import { chatStreamEventSchema } from '@chanyuxi/blog-contracts/chat'

import { ApiError, ApiErrorKind } from '@/api'

/** NDJSON chunks can split both UTF-8 characters and event boundaries. */
export async function* readChatStream(
  body: ReadableStream<Uint8Array>,
  requestId?: string,
) {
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
        const event = parseEvent(line, requestId)
        if (event.type === 'error') {
          throw new ApiError('Chat stream failed', ApiErrorKind.Stream, {
            requestId,
          })
        }
        if (event.type === 'done') {
          if (!hasText)
            throw ApiError.contract('Empty chat reply', { requestId })
          return
        }

        hasText ||= Boolean(event.content.trim())
        yield event.content
      }

      if (done)
        throw new ApiError(
          'Chat stream ended before completion',
          ApiErrorKind.Stream,
          { requestId },
        )
    }
  }
  finally {
    await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
}

function parseEvent(line: string, requestId?: string) {
  let value: unknown
  try {
    value = JSON.parse(line)
  }
  catch {
    throw ApiError.contract('Invalid chat event JSON', { requestId })
  }

  const result = chatStreamEventSchema.safeParse(value)
  if (!result.success)
    throw ApiError.contract('Invalid chat event', { requestId })
  return result.data
}
