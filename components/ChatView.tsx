'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { use, useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Chat } from '@/types/chat';

export default function ChatView({ chatPromise }: { chatPromise: Promise<Chat> }) {
  const chat = use(chatPromise);

  const { messages, sendMessage, status } = useChat({
    id: chat.id.toString(),
    transport: new DefaultChatTransport({
      api: `/api/chat/${chat.id}`,
    }),
  });
  const [input, setInput] = useState('');

  return (
    <div className="p-4">
      {messages.map(message => (
        <div key={message.id}>
          {message.role === 'user' ? 'User: ' : 'AI: '}
          {message.parts.map((part, index) =>
            part.type === 'text' ? <span key={index}>{part.text}</span> : null,
          )}
        </div>
      ))}

      <form
        className="flex gap-2"
        onSubmit={e => {
          e.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput('');
          }
        }}
      >
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={status !== 'ready'}
          placeholder="Say something..."
        />
        <Button type="submit" disabled={status !== 'ready'}>
          Submit
        </Button>
      </form>
    </div>
  );
}