import type { ChatTurn } from '@chanyuxi/blog-contracts/chat'

export type ChatMessage = {
  id: string
  status: 'canceled' | 'complete' | 'failed' | 'pending'
} & ChatTurn
