import { chatStreamEventSchema } from '@chanyuxi/blog-contracts/chat'

import { ApiError, ApiErrorKind } from '@/api/error'

/** NDJSON chunks can split both UTF-8 characters and event boundaries. */
export async function* readChatStream(
  body: ReadableStream<Uint8Array>,
  requestId?: string,
  status?: number,
) {
  const details = { requestId, status }
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let hasText = false

  try {
    while (true) {
      const { done, value } = await reader.read()

      buffer += decoder.decode(value, { stream: !done })
      const lines = buffer.split('\n')

      buffer = done ? '' : (lines.pop() ?? '')

      for (const line of lines) {
        if (!line.trim()) continue // Heartbeat
        const event = parseEvent(line, details)

        if (event.type === 'error') {
          throw new ApiError('Chat stream failed', ApiErrorKind.Stream, details)
        }

        if (event.type === 'done') {
          if (!hasText)
            throw new ApiError('Empty chat reply', ApiErrorKind.Contract, details)

          return
        }

        hasText ||= Boolean(event.content.trim())
        yield event.content
      }

      if (done)
        throw new ApiError('Chat stream ended before completion', ApiErrorKind.Stream, details)
    }
  }
  finally {
    void reader.cancel().catch(() => {})
    reader.releaseLock()
  }
}

function parseEvent(line: string, details: { requestId?: string, status?: number }) {
  let value: unknown

  try {
    value = JSON.parse(line)
  }
  catch (cause) {
    throw new ApiError('Invalid chat event JSON', ApiErrorKind.Contract, { ...details, cause })
  }

  const result = chatStreamEventSchema.safeParse(value)

  if (!result.success) {
    throw new ApiError('Invalid chat event', ApiErrorKind.Contract, { ...details, cause: result.error })
  }

  return result.data
}
