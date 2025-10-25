import 'server-only';
import { Chat } from "@/types/chat";
import { cacheTag, updateTag } from "next/cache";

const chats: Chat[] = [];

export async function getChats() {
  'use cache'
  cacheTag('chats');
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  return chats;
}

export async function createChat(title: string) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newChat: Chat = { id: chats.length + 1, title, timestamp: new Date().toISOString() }
  chats.push(newChat);
  updateTag('chats');
  return newChat;
}