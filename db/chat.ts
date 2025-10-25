import 'server-only';
import { Chat } from "@/types/chat";
import { cacheTag, updateTag } from "next/cache";
import { readContent, writeContent } from '@/lib/fileUtils';

export async function getChats() {
  'use cache'
  cacheTag('chats');
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  return await readContent<Chat[]>('chats.json') ?? [];
}

export async function createChat(title: string) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const chats = (await readContent<Chat[]>('chats.json')) ?? [];
  const newChat: Chat = { 
    id: chats.length > 0 ? Math.max(...chats.map(c => c.id)) + 1 : 1, 
    title, 
    timestamp: new Date().toISOString() 
  }; 
  chats.push(newChat);
  await writeContent<Chat[]>('chats.json', chats);
  updateTag('chats');
  return newChat;
}

export async function getChat(id: number) {
  const chats = await readContent<Chat[]>('chats.json') ?? [];
  return chats.find(chat => chat.id === id);
}