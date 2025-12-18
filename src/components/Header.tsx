"use client";

import { Search, Moon, Sun, Languages, Bell, HelpCircle, ChevronLeft } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function Header({ onMenuClick, showMenuButton = false }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="h-14 md:h-16 border-b border-[var(--border-light)] flex items-center justify-between px-4 md:px-6 bg-[var(--bg-secondary)]">
      {/* Left Section - Back button & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 -ms-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <h1 className="text-lg font-semibold text-[var(--text-primary)]">
          {t.commandCenter}
        </h1>
      </div>

      {/* Center - Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full h-10 ps-10 pe-4 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-light)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-secondary)]"
          />
        </div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-1 md:gap-2">
        {/* Language Toggle */}
        <button
          onClick={toggleLanguage}
          className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          title={language === 'en' ? 'العربية' : 'English'}
        >
          <Languages size={20} />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <button className="hidden md:flex p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors">
          <Bell size={20} />
        </button>

        {/* Help */}
        <button className="hidden md:flex p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors">
          <HelpCircle size={20} />
        </button>

        {/* User Avatar */}
        <button className="ms-2 w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--text-inverse)] flex items-center justify-center text-sm font-medium">
          U
        </button>
      </div>
    </header>
  );
}
