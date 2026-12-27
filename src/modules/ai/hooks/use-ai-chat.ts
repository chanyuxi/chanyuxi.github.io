import type { ChatMessage } from '../type'

import { MAX_CHAT_MESSAGE_LENGTH } from '@chanyuxi/blog-contracts/chat'
import { type SubmitEvent, useEffect, useRef, useState } from 'react'

import { ApiError, ApiErrorKind } from '@/api'
import { errorKey } from '@/libs/error-key'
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

  useEffect(() => () => requestRef.current?.abort(), [])

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    // The ref also blocks two submits before React renders the loading state.
    if (loading || requestRef.current) {
      return
    }

    const message = input.trim()
    if (!message || input.length > MAX_CHAT_MESSAGE_LENGTH) {
      setError('chatLength')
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
    const cancelFlush = () => {
      if (flushTimer !== undefined) {
        clearTimeout(flushTimer)
        flushTimer = undefined
      }
    }

    const flushReply = () => {
      flushTimer = undefined
      setMessages(current => current.map(message =>
        message.id === replyId ? { ...message, content: reply } : message,
      ))
    }

    try {
      const history = messages.filter(message => message.status === 'complete')
      for await (const delta of requestStreamChat(history, message, controller.signal)) {
        reply += delta
        if (flushTimer === undefined) {
          flushTimer = setTimeout(flushReply, STREAM_FLUSH_INTERVAL_MS)
        }
      }

      // Commit any tail the throttle has not flushed yet, then finalize.
      cancelFlush()

      setMessages(current => current.map(message =>
        message.id === replyId
          ? { ...message, content: reply, status: 'complete' }
          : message.id === userId
            ? { ...message, status: 'complete' }
            : message,
      ))
      setInput('')
    }
    catch (error) {
      cancelFlush()

      if (!controller.signal.aborted) {
        setMessages(current => current.map(message =>
          message.id === replyId
            ? { ...message, content: reply, status: 'failed' }
            : message.id === userId
              ? { ...message, status: 'failed' }
              : message,
        ))
        if (!reply.trim()) {
          setMessages(current => current.filter(message => message.id !== replyId))
        }
        if (error instanceof ApiError && error.kind === ApiErrorKind.Http) {
          setError(errorKey(error, 'AI_UPSTREAM_FAILED'))
        }
        else {
          setError(reply.trim() ? 'replyInterrupted' : 'replyFailed')
        }
      }
      controller.abort()
    }
    finally {
      requestRef.current = null
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  return {
    error,
    handleSubmit,
    input,
    inputRef,
    loading,
    messages,
    setInput,
  }
}
