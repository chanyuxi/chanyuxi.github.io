import type { ChatTurn } from '@chanyuxi/blog-contracts/chat'

import {
  chatRequestSchema,
  MAX_CHAT_ASSISTANT_MESSAGE_LENGTH,
  MAX_CHAT_CONTEXT_MESSAGES,
} from '@chanyuxi/blog-contracts/chat'

import { parseRequest } from '@/api/contract'
import { ApiError, ApiErrorKind } from '@/api/error'
import { apiUrl } from '@/api/url'

import { readChatStream } from './stream'

const RESPONSE_TIMEOUT_MS = 10_000
const FIRST_DELTA_TIMEOUT_MS = 60_000
const IDLE_TIMEOUT_MS = 30_000

export async function* requestStreamChat(
  history: ChatTurn[],
  message: string,
  cancelSignal: AbortSignal,
) {
  // Either signal can stop fetch and its response body. Keep the originals
  // so the catch block can tell a user cancellation from a timeout.
  const timeout = new AbortController()
  const signal = AbortSignal.any([cancelSignal, timeout.signal])
  let timer: ReturnType<typeof setTimeout> | undefined
  let response: Response | undefined
  let requestId: string | undefined

  // Reuse one timer while waiting for headers, then the first text, then more text.
  // Each reset replaces the previous deadline, so long replies can keep streaming.
  function resetTimeout(ms: number) {
    clearTimeout(timer)
    timer = setTimeout(() => timeout.abort(), ms)
  }

  try {
    signal.throwIfAborted()
    const payload = createChatPayload(history, message)

    resetTimeout(RESPONSE_TIMEOUT_MS)
    response = await fetch(apiUrl('/api/chat'), {
      body: JSON.stringify(payload),
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      signal,
    })

    requestId = response.headers.get('X-Request-Id') ?? undefined
    const { body, status } = response

    if (!response.ok) {
      // fetch resolves when headers arrive. Keep the timer running in case
      // the server stalls while sending the error body.
      const error: unknown = await response.json()

      throw ApiError.fromResponse(status, error, requestId)
    }

    if (!body) {
      throw new ApiError('Missing chat stream', ApiErrorKind.Contract, {
        requestId,
        status,
      })
    }

    // The model may need extra time to start generating the reply.
    resetTimeout(FIRST_DELTA_TIMEOUT_MS)

    for await (const delta of readChatStream(body, requestId, status)) {
      // A single network read can buffer several events before cancellation.
      signal.throwIfAborted()

      // Only visible text resets the idle timer. Still yield whitespace for formatting.
      if (delta.trim()) resetTimeout(IDLE_TIMEOUT_MS)
      yield delta
    }
    // A buffered "done" event can end the loop without another network read.
    signal.throwIfAborted()
  }
  catch (cause) {
    const details = { cause, requestId, status: response?.status }

    if (cancelSignal.aborted) {
      throw new ApiError('Request canceled', ApiErrorKind.Canceled, {
        ...details,
        cause: cancelSignal.reason,
      })
    }

    if (timeout.signal.aborted) {
      throw new ApiError('Chat timed out', ApiErrorKind.Timeout, details)
    }

    // Preserve errors already classified by the schema or stream parser.
    if (cause instanceof ApiError) throw cause

    // A gateway may return HTML or an empty body. JSON decoding then fails,
    // but the HTTP status and request ID are still useful.
    if (response && !response.ok && cause instanceof SyntaxError) {
      throw ApiError.fromResponse(response.status, null, requestId, cause)
    }
    throw new ApiError('Chat connection failed', ApiErrorKind.Network, details)
  }
  finally {
    clearTimeout(timer)
  }
}

function createChatPayload(history: ChatTurn[], message: string) {
  const messages: ChatTurn[] = [{ content: message, role: 'user' }]

  // History contains completed user/assistant pairs. Walk backward to favor
  // recent exchanges and prepend each pair to restore chronological order.
  // The current question already occupies one slot in the message limit.
  for (
    let i = history.length - 1;
    i > 0 && messages.length + 2 <= MAX_CHAT_CONTEXT_MESSAGES;
    i -= 2
  ) {
    const answer = history[i]

    // Skip both turns when the answer is too long, keeping the roles alternating.
    if (answer.content.length > MAX_CHAT_ASSISTANT_MESSAGE_LENGTH) continue
    messages.unshift(history[i - 1], answer)
  }

  return parseRequest(chatRequestSchema, { messages })
}
