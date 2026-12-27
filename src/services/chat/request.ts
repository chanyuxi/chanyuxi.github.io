import type { ChatTurn } from '@chanyuxi/blog-contracts/chat'

import {
  chatRequestSchema,
  MAX_CHAT_ASSISTANT_MESSAGE_LENGTH,
  MAX_CHAT_CONTEXT_MESSAGES,
} from '@chanyuxi/blog-contracts/chat'

import { ApiError, ApiErrorKind, parseRequest } from '@/api'
import { httpError } from '@/api/response'
import { apiUrl } from '@/api/url'

import { readChatStream } from './stream'

export async function* requestStreamChat(history: ChatTurn[], message: string, signal: AbortSignal) {
  const messages: ChatTurn[] = [{ content: message, role: 'user' }]

  // Keep complete exchanges together. A long answer must not block the next question.
  for (
    let i = history.length - 1;
    i > 0 && messages.length + 2 <= MAX_CHAT_CONTEXT_MESSAGES;
    i -= 2
  ) {
    const answer = history[i]
    if (answer.content.length > MAX_CHAT_ASSISTANT_MESSAGE_LENGTH) continue
    messages.unshift(history[i - 1], answer)
  }

  const payload = parseRequest(chatRequestSchema, { messages })
  const response = await fetch(apiUrl('/api/chat'), {
    body: JSON.stringify(payload),
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
    signal,
  }).catch((error: unknown) => {
    if (signal.aborted) throw error
    throw new ApiError('Network request failed', ApiErrorKind.Network)
  })

  const requestId = response.headers.get('X-Request-Id') ?? undefined
  if (!response.ok) {
    const error: unknown = await response.json().catch(() => null)
    throw httpError(response.status, error, requestId)
  }
  if (!response.body)
    throw ApiError.contract('Missing chat stream', { requestId })

  try {
    yield* readChatStream(response.body, requestId)
  }
  catch (error) {
    if (signal.aborted || error instanceof ApiError) throw error
    throw new ApiError('Chat connection lost', ApiErrorKind.Network, {
      requestId,
    })
  }
}
