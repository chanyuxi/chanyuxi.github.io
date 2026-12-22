import { useTranslation } from 'react-i18next'

import { ChatInput } from './components/chat-input'
import { ChatMessageList } from './components/chat-message-list'
import { useAIChat } from './hooks/use-ai-chat'

export default function AIChat() {
  const { t } = useTranslation()
  const { error, handleSubmit, input, inputRef, loading, messages, setInput } = useAIChat()

  return (
    <section className="section-spacing">
      <div className="base-container">
        <div className="mb-8 space-y-4">
          <h1 className="display-heading">
            {t('chat.title')}
          </h1>
          <p className="section-body">
            {t('chat.description')}
          </p>
        </div>

        <ChatMessageList error={error} loading={loading} messages={messages} />
        <ChatInput
          input={input}
          inputRef={inputRef}
          loading={loading}
          onChange={setInput}
          onSubmit={handleSubmit}
        />
      </div>
    </section>
  )
}
