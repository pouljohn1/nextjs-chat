import { getChat } from '@/db/chat';
import { openai } from '@ai-sdk/openai';
import { convertToModelMessages, streamText, UIMessage } from 'ai';
import { NextRequest } from 'next/server';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: NextRequest, { params }: { params: Promise<{ chatId: string }> }
) {
  const { chatId } = await params;
  const chat = await getChat(Number.parseInt(chatId, 10));
  if (!chat) {
    return new Response('Chat not found', { status: 404 });
  }
  
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: openai('gpt-4.1'),
    system: 'You are a helpful assistant.',
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}