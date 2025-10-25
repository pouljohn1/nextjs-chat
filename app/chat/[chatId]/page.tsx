import ChatView from "@/components/ChatView";
import { Skeleton } from "@/components/ui/skeleton";
import { getChat } from "@/db/chat";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default async function ChatPage({ params }: PageProps<"/chat/[chatId]">) {
  'use cache'

  const chatPromise = params.then(p => p.chatId)
    .then(id => getChat(Number.parseInt(id, 10)))
    .then(chat => chat ?? redirect('/404'))
  return (
    <Suspense fallback={
      <div className="p-4">
        <Skeleton className="w-full h-[40px] mb-4" />
      </div>
    }>
      <ChatView chatPromise={chatPromise} />
    </Suspense>
  )
}