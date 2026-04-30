import { useState } from 'react';
import useStore from '@/store';
import { callClaude, APIError } from '@/lib/api';
import { SYSTEM_PROMPT } from '@/lib/systemPrompt';

export function useChat() {
  const [isLoading, setIsLoading] = useState(false);
  const { messages, addMessage } = useStore();

  async function sendMessage(text: string) {
    if (!text.trim() || isLoading) return;

    addMessage({ role: 'user', content: text });
    setIsLoading(true);

    try {
      const history = useStore.getState().messages
        .slice(-24)
        .filter((m) => m.role !== 'error')
        .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const reply = await callClaude(history, SYSTEM_PROMPT);
      addMessage({ role: 'assistant', content: reply });
    } catch (err) {
      const msg = err instanceof APIError ? err.message : 'Error inesperado. Inténtalo de nuevo.';
      addMessage({ role: 'error', content: msg });
    } finally {
      setIsLoading(false);
    }
  }

  return { messages, isLoading, sendMessage };
}
