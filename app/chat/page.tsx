import { MainLayout } from "@/components/layout/main-layout"
import { ChatInterface } from "@/components/chat/chat-interface"
import { ChatSidebar } from "@/components/chat/chat-sidebar"

export default function ChatPage() {
  return (
    <MainLayout>
      <div className="flex h-full">
        <ChatSidebar />
        <ChatInterface />
      </div>
    </MainLayout>
  )
}
