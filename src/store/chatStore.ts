import { create } from 'zustand';

export type GiftType = 'ROSE' | 'GEM' | 'LION' | 'UNIVERSE';

export interface ChatMessage {
  id: string;
  username: string;
  text: string;
  isGift?: boolean;
  giftType?: GiftType;
  damageValue?: number;
  timestamp: number;
}

interface ChatState {
  messages: ChatMessage[];
  addMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  addMessage: (msg) => {
    set((state) => {
      const newMessage = {
        ...msg,
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now()
      };
      // Keep only last 50 messages
      const newMessages = [...state.messages, newMessage].slice(-50);
      return { messages: newMessages };
    });
  },
  clearMessages: () => set({ messages: [] })
}));
