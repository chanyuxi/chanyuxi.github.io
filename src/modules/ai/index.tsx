import { useTranslation } from 'react-i18next'

import { ChatInput } from './components/chat-input'
import { ChatMessageList } from './components/chat-message-list'
import { useAIChat } from './hooks/use-ai-chat'

export default function AIChat() {
  const { t } = useTranslation()
  const {
    error, handleStop, handleSubmit, input, inputRef, loading, messages, setInput,
  } = useAIChat()

  return (
    <section className="section-spacing">
      <div className="base-container">
        <h1 className="display-heading mb-8">
          {t('chat.title')}
        </h1>

        <ChatMessageList
          error={error}
          loading={loading}
          messages={messages}
        />
        <ChatInput
          input={input}
          inputRef={inputRef}
          loading={loading}
          onChange={setInput}
          onStop={handleStop}
          onSubmit={handleSubmit}
        />
      </div>
    </section>
  )
}
