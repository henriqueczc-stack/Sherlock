"use client";

import { Sidebar } from "@/components/Sidebar";
import { SideChat } from "@/components/SideChat";
import { UserNav } from "@/components/UserNav";
import { ChatProvider, useChatState } from "@/contexts/ChatContext";
import { ProfileProvider } from "@/contexts/ProfileContext";

function DashboardLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen } = useChatState();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen relative overflow-x-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-16 items-center justify-end px-8">
            <UserNav />
          </div>
        </header>

        {/* Main Content */}
        <div 
          className="p-8 transition-all duration-300"
          style={{ marginRight: isOpen ? '384px' : '48px' }}
        >
          {/* Background Gradients for Dashboard Area */}
          <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden">
             <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
             <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]" />
          </div>
          
          {children}
        </div>
      </main>

      {/* Fixed Side Chat */}
      <SideChat />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProfileProvider>
      <ChatProvider>
        <DashboardLayoutContent>{children}</DashboardLayoutContent>
      </ChatProvider>
    </ProfileProvider>
  );
}
