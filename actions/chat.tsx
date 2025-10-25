'use server';

import { createChat } from "@/db/chat";

export async function createChatAction(title: string) {
  await createChat(title);
}