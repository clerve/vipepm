"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { KanbanBoard } from "@/components/KanbanBoard";
import { Sidebar } from "@/components/Sidebar";

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header onMenuClick={toggleSidebar} showMenuButton />
      <main className="flex-1 flex overflow-hidden relative">
        <KanbanBoard />
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      </main>
    </div>
  );
}
