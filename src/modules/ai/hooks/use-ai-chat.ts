import type { ChatMessage } from '../type'

import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { MAX_CHAT_MESSAGE_LENGTH } from '@chanyuxi/blog-contracts/chat'
import { type SubmitEvent, useEffect, useRef, useState } from 'react'

import { ApiError, ApiErrorKind } from '@/api/error'
import { requestStreamChat } from '@/services/chat/request'

// Stream deltas are batched into ~16 state updates per second so the token
// rate never dictates the render rate. The completion and error updates
// below always commit the final content, so no tail is lost to the throttle.
const STREAM_FLUSH_INTERVAL_MS = 60

export function useAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<null | string>(null)
  const requestRef = useRef<AbortController | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const handleStop = () => requestRef.current?.abort()

  useEffect(() => () => {
    requestRef.current?.abort()
    requestRef.current = null
  }, [])

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    // The ref also blocks two submits before React renders the loading state.
    if (loading || requestRef.current) {
      return
    }

    const message = input.trim()

    if (!message || input.length > MAX_CHAT_MESSAGE_LENGTH) {
      setError('chat.chatLength')

      return
    }

    const controller = new AbortController()
    const userId = crypto.randomUUID()
    const replyId = crypto.randomUUID()
    let reply = ''
    let flushTimer: ReturnType<typeof setTimeout> | undefined

    requestRef.current = controller
    setLoading(true)
    setError(null)
    setMessages(current => [...current, {
      content: message,
      id: userId,
      role: 'user',
      status: 'pending',
    }, {
      content: '',
      id: replyId,
      role: 'assistant',
      status: 'pending',
    }])

    // Deltas accumulate in `reply`; flushes apply the latest text at a
    // fixed interval instead of once per token.
    const flushReply = () => {
      flushTimer = undefined

      if (controller.signal.aborted) return
      setMessages(current => current.map(message =>
        message.id === replyId ? { ...message, content: reply } : message,
      ))
    }

    let status: ChatMessage['status'] = 'complete'

    try {
      const history = messages.filter(message => message.status === 'complete')

      for await (const delta of requestStreamChat(history, message, controller.signal)) {
        reply += delta

        if (flushTimer === undefined) {
          flushTimer = setTimeout(flushReply, STREAM_FLUSH_INTERVAL_MS)
        }
      }
    }
    catch (error) {
      if (error instanceof ApiError && error.kind === ApiErrorKind.Canceled) {
        status = 'canceled'
      }
      else {
        status = 'failed'
        setError(chatErrorMessage(error, Boolean(reply.trim())))
      }
    }
    finally {
      clearTimeout(flushTimer)
    }

    if (requestRef.current !== controller) return

    // Commit the unflushed tail, but never keep an empty assistant bubble.
    setMessages(current => current.flatMap<ChatMessage>((item) => {
      if (item.id === userId) return { ...item, status }

      if (item.id !== replyId) return item

      return reply.trim() ? { ...item, content: reply, status } : []
    }))

    if (status === 'complete') setInput('')
    requestRef.current = null
    setLoading(false)
    inputRef.current?.focus()
  }

  return {
    error,
    handleStop,
    handleSubmit,
    input,
    inputRef,
    loading,
    messages,
    setInput,
  }
}

function chatErrorMessage(error: unknown, hasReply: boolean) {
  if (hasReply) return 'chat.replyInterrupted'

  if (error instanceof ApiError) {
    if (error.code === ApiErrorCode.InvalidRequest) return 'chat.invalidChatRequest'

    if (
      error.kind === ApiErrorKind.Timeout
      || error.code === ApiErrorCode.ServiceUnavailable
      || error.code === ApiErrorCode.RateLimited
    ) return 'chat.chatUnavailable'
  }

  return 'chat.replyFailed'
}
