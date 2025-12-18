"use client";

import { useState, useEffect } from "react";
import { TodoList } from "./TodoList";
import { Notes } from "./Notes";
import { ListTodo, FileText, ChevronDown, PanelRightClose, PanelRight, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isTasksCollapsed, setIsTasksCollapsed] = useState(false);
  const [isNotesCollapsed, setIsNotesCollapsed] = useState(false);
  const { t, direction } = useLanguage();

  // Persist collapsed states
  useEffect(() => {
    const sidebarStored = localStorage.getItem("vibepm-sidebar-collapsed");
    const tasksStored = localStorage.getItem("vibepm-tasks-collapsed");
    const notesStored = localStorage.getItem("vibepm-notes-collapsed");
    if (sidebarStored) setIsSidebarCollapsed(sidebarStored === "true");
    if (tasksStored) setIsTasksCollapsed(tasksStored === "true");
    if (notesStored) setIsNotesCollapsed(notesStored === "true");
  }, []);

  const toggleSidebarCollapsed = () => {
    const newValue = !isSidebarCollapsed;
    setIsSidebarCollapsed(newValue);
    localStorage.setItem("vibepm-sidebar-collapsed", String(newValue));
  };

  const toggleTasksCollapsed = () => {
    const newValue = !isTasksCollapsed;
    setIsTasksCollapsed(newValue);
    localStorage.setItem("vibepm-tasks-collapsed", String(newValue));
  };

  const toggleNotesCollapsed = () => {
    const newValue = !isNotesCollapsed;
    setIsNotesCollapsed(newValue);
    localStorage.setItem("vibepm-notes-collapsed", String(newValue));
  };

  // Use RTL-aware panel icons
  const CollapsedIcon = direction === 'rtl' ? PanelRight : PanelRightClose;
  const ExpandedIcon = direction === 'rtl' ? PanelRightClose : PanelRight;

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay md:hidden ${isOpen ? 'active' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`
        flex flex-col
        bg-gradient-to-b from-[var(--panel-dark)]/90 to-[var(--nebula-dark)]/80
        border-s border-[var(--border-dim)]
        backdrop-blur-sm
        transition-all duration-300 ease-in-out

        /* Mobile: fixed drawer */
        fixed md:relative
        inset-y-0 end-0
        z-50 md:z-auto
        w-[85vw] sm:w-80
        ${isOpen ? 'translate-x-0 rtl:-translate-x-0' : 'translate-x-full rtl:-translate-x-full'} md:translate-x-0 md:rtl:translate-x-0

        /* Desktop: collapsible sidebar */
        ${isSidebarCollapsed ? "md:w-12" : "md:w-80"}
      `}>
      {/* Sidebar Toggle Button */}
      <div className="h-12 flex items-center justify-between border-b border-[var(--border-dim)]">
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="
            md:hidden p-3
            text-[var(--text-muted)] hover:text-[var(--neon-cyan)]
            hover:bg-[var(--panel-hover)]/30
            transition-colors duration-200
          "
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>

        {/* Mobile title */}
        <span
          className="md:hidden text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          {t.quickTasks}
        </span>

        {/* Desktop collapse toggle */}
        <button
          onClick={toggleSidebarCollapsed}
          className="
            hidden md:flex flex-1 h-full items-center justify-center
            hover:bg-[var(--panel-hover)]/30
            transition-colors duration-200
          "
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? (
            <ExpandedIcon size={18} className="text-[var(--neon-cyan)]" />
          ) : (
            <CollapsedIcon size={18} className="text-[var(--text-muted)] hover:text-[var(--neon-cyan)] transition-colors" />
          )}
        </button>

        {/* Mobile spacer */}
        <div className="md:hidden w-12" />
      </div>

      {/* Sidebar Content - Hidden when collapsed on desktop only */}
      <div className={`
        flex-1 flex flex-col overflow-hidden
        transition-opacity duration-300
        ${isSidebarCollapsed ? "md:opacity-0 md:pointer-events-none" : "opacity-100"}
      `}>
        {/* Quick Tasks Section */}
        <div className={`
          flex flex-col border-b border-[var(--border-dim)] overflow-hidden
          transition-all duration-300 ease-in-out
          ${isTasksCollapsed ? "flex-none" : "flex-1"}
        `}>
          {/* Section Header - Clickable */}
          <button
            onClick={toggleTasksCollapsed}
            className="
              relative w-full px-4 py-3 border-b border-[var(--border-dim)]/50
              hover:bg-[var(--panel-hover)]/30
              transition-colors duration-200
              text-start
            "
          >
            {/* Top accent */}
            <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[var(--neon-magenta)]/30 to-transparent" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[var(--neon-magenta)]/10">
                  <ListTodo size={14} className="text-[var(--neon-magenta)]" />
                </div>
                <h3
                  className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {t.quickTasks}
                </h3>
              </div>

              {/* Collapse indicator */}
              <ChevronDown
                size={16}
                className={`
                  text-[var(--text-muted)]
                  transition-transform duration-300
                  ${isTasksCollapsed ? "ltr:-rotate-90 rtl:rotate-90" : "rotate-0"}
                `}
              />
            </div>
          </button>

          {/* Collapsible content */}
          <div className={`
            overflow-hidden transition-all duration-300 ease-in-out
            ${isTasksCollapsed ? "max-h-0 opacity-0" : "max-h-[500px] opacity-100 flex-1"}
          `}>
            <div className="p-4 h-full overflow-hidden">
              <TodoList />
            </div>
          </div>
        </div>

        {/* Notes Section */}
        <div className={`
          flex flex-col overflow-hidden
          transition-all duration-300 ease-in-out
          ${isNotesCollapsed ? "flex-none" : "flex-1"}
        `}>
          {/* Section Header - Clickable */}
          <button
            onClick={toggleNotesCollapsed}
            className="
              relative w-full px-4 py-3 border-b border-[var(--border-dim)]/50
              hover:bg-[var(--panel-hover)]/30
              transition-colors duration-200
              text-start
            "
          >
            {/* Top accent */}
            <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[var(--neon-purple)]/30 to-transparent" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[var(--neon-purple)]/10">
                  <FileText size={14} className="text-[var(--neon-purple)]" />
                </div>
                <h3
                  className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}
                >
                  {t.missionNotes}
                </h3>
              </div>

              {/* Collapse indicator */}
              <ChevronDown
                size={16}
                className={`
                  text-[var(--text-muted)]
                  transition-transform duration-300
                  ${isNotesCollapsed ? "ltr:-rotate-90 rtl:rotate-90" : "rotate-0"}
                `}
              />
            </div>
          </button>

          {/* Collapsible content */}
          <div className={`
            overflow-hidden transition-all duration-300 ease-in-out
            ${isNotesCollapsed ? "max-h-0 opacity-0" : "max-h-[500px] opacity-100 flex-1"}
          `}>
            <div className="p-4 h-full overflow-hidden">
              <Notes />
            </div>
          </div>
        </div>
      </div>

      {/* Collapsed state icons - desktop only */}
      {isSidebarCollapsed && (
        <div className="hidden md:flex flex-1 flex-col items-center pt-4 gap-4">
          <div className="p-2 rounded-lg bg-[var(--neon-magenta)]/10">
            <ListTodo size={16} className="text-[var(--neon-magenta)]" />
          </div>
          <div className="p-2 rounded-lg bg-[var(--neon-purple)]/10">
            <FileText size={16} className="text-[var(--neon-purple)]" />
          </div>
        </div>
      )}

      {/* Bottom decorative accent */}
      <div className="h-[2px] bg-gradient-to-r from-[var(--neon-cyan)]/20 via-[var(--neon-purple)]/40 to-[var(--neon-magenta)]/20" />
    </aside>
    </>
  );
}
