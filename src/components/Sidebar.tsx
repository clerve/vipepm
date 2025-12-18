"use client";

import { useState, useEffect } from "react";
import { Home, CheckSquare, Users, TrendingUp, FileText, BarChart3, MoreHorizontal, HelpCircle, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

interface NavItem {
  icon: typeof Home;
  label: string;
  href: string;
  active?: boolean;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const { t } = useLanguage();
  const [activeItem, setActiveItem] = useState("tasks");

  const navItems: NavItem[] = [
    { icon: Home, label: "Home", href: "home" },
    { icon: CheckSquare, label: "Tasks", href: "tasks", active: true },
    { icon: Users, label: "My Team", href: "team" },
    { icon: TrendingUp, label: "Progress", href: "progress" },
    { icon: FileText, label: "Notes", href: "notes" },
    { icon: BarChart3, label: "Insights", href: "insights" },
  ];

  // Close on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && onClose) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay md:hidden ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />

      <aside className={`
        flex flex-col
        bg-[var(--sidebar-bg)]
        border-e border-[var(--sidebar-border)]
        transition-all duration-300 ease-in-out

        /* Mobile: fixed drawer */
        fixed md:relative
        inset-y-0 start-0
        z-50 md:z-auto
        w-64 md:w-20
        ${isOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'} md:translate-x-0
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-[var(--sidebar-border)] px-4">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary)] flex items-center justify-center">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <span className="md:hidden ms-3 font-semibold text-[var(--text-primary)]">VibePM</span>

          {/* Mobile close button */}
          <button
            onClick={onClose}
            className="md:hidden ms-auto p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--sidebar-hover)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.href;

            return (
              <button
                key={item.href}
                onClick={() => setActiveItem(item.href)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                  transition-colors duration-200
                  ${isActive
                    ? 'bg-[var(--primary-light)] text-[var(--primary)]'
                    : 'text-[var(--sidebar-icon)] hover:bg-[var(--sidebar-hover)] hover:text-[var(--text-primary)]'
                  }
                `}
              >
                <Icon size={20} className="flex-shrink-0" />
                <span className="md:hidden text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="py-4 px-2 border-t border-[var(--sidebar-border)] space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[var(--sidebar-icon)] hover:bg-[var(--sidebar-hover)] hover:text-[var(--text-primary)] transition-colors">
            <MoreHorizontal size={20} className="flex-shrink-0" />
            <span className="md:hidden text-sm font-medium">More</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[var(--sidebar-icon)] hover:bg-[var(--sidebar-hover)] hover:text-[var(--text-primary)] transition-colors">
            <HelpCircle size={20} className="flex-shrink-0" />
            <span className="md:hidden text-sm font-medium">Help</span>
          </button>
        </div>
      </aside>
    </>
  );
}
