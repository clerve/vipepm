"use client";

import { Activity, Zap, Moon, Sun, Languages, Menu } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function Header({ onMenuClick, showMenuButton = false }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="relative h-14 md:h-16 border-b border-[var(--border-dim)] flex items-center justify-between px-4 md:px-8 bg-[var(--panel-dark)]/80 backdrop-blur-md transition-colors duration-300">
      {/* Decorative top line with gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-50" />

      {/* Logo Section */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Mobile Menu Button */}
        {showMenuButton && (
          <button
            onClick={onMenuClick}
            className="
              md:hidden p-2 -ms-2 rounded-lg
              text-[var(--text-muted)] hover:text-[var(--neon-cyan)]
              hover:bg-[var(--neon-cyan)]/10
              transition-colors duration-200
            "
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
        )}

        {/* Animated Logo Icon */}
        <div className="relative">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-purple)] flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-shadow duration-300">
            <Zap size={16} className="text-[var(--void-black)] md:hidden" strokeWidth={2.5} />
            <Zap size={18} className="text-[var(--void-black)] hidden md:block" strokeWidth={2.5} />
          </div>
          {/* Pulse ring effect - hidden on mobile for performance */}
          <div className="absolute inset-0 rounded-lg bg-[var(--neon-cyan)] opacity-30 animate-ping hidden md:block" style={{ animationDuration: '3s' }} />
        </div>

        {/* Logo Text */}
        <div className="flex flex-col">
          <h1 className="text-base md:text-lg font-semibold tracking-[0.15em] md:tracking-[0.2em] text-[var(--text-primary)] uppercase transition-colors duration-300" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            VibePM
          </h1>
          <span className="hidden sm:block text-[10px] text-[var(--text-muted)] tracking-widest uppercase transition-colors duration-300">
            {t.commandCenter}
          </span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Language Toggle */}
        <button
          onClick={toggleLanguage}
          className="
            relative flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-xl
            bg-gradient-to-br from-[var(--panel-dark)] to-[var(--nebula-dark)]
            border border-[var(--border-dim)]
            hover:border-[var(--border-glow)]
            transition-all duration-300
            hover:shadow-[var(--glow-subtle)]
            group
          "
          aria-label={`Switch to ${language === 'en' ? 'Arabic' : 'English'}`}
        >
          <Languages size={14} className="text-[var(--neon-purple)] md:w-4 md:h-4" />
          <span
            className="text-[10px] md:text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            {language === 'en' ? 'عربي' : 'EN'}
          </span>

          {/* Hover glow effect */}
          <div className="
            absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100
            bg-gradient-to-br from-[var(--neon-purple)]/10 to-[var(--neon-magenta)]/10
            transition-opacity duration-300
            pointer-events-none
          " />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="
            relative p-2 md:p-2.5 rounded-xl
            bg-gradient-to-br from-[var(--panel-dark)] to-[var(--nebula-dark)]
            border border-[var(--border-dim)]
            hover:border-[var(--border-glow)]
            transition-all duration-300
            hover:shadow-[var(--glow-subtle)]
            group
          "
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {/* Rotating icon container */}
          <div className="relative w-4 h-4 md:w-5 md:h-5">
            {/* Sun icon */}
            <Sun
              size={16}
              className={`
                absolute inset-0 md:w-5 md:h-5
                text-[var(--status-todo)]
                transition-all duration-500
                ${theme === 'light'
                  ? 'opacity-100 rotate-0 scale-100'
                  : 'opacity-0 rotate-90 scale-50'
                }
              `}
            />
            {/* Moon icon */}
            <Moon
              size={16}
              className={`
                absolute inset-0 md:w-5 md:h-5
                text-[var(--neon-cyan)]
                transition-all duration-500
                ${theme === 'dark'
                  ? 'opacity-100 rotate-0 scale-100'
                  : 'opacity-0 -rotate-90 scale-50'
                }
              `}
            />
          </div>

          {/* Hover glow effect */}
          <div className="
            absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100
            bg-gradient-to-br from-[var(--neon-cyan)]/10 to-[var(--neon-purple)]/10
            transition-opacity duration-300
            pointer-events-none
          " />
        </button>

        {/* Divider - hidden on mobile */}
        <div className="hidden md:block w-px h-8 bg-[var(--border-dim)]" />

        {/* Status Indicators - hidden on small screens */}
        <div className="hidden md:flex items-center gap-4">
          {/* Connection Status */}
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <div className="relative flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[var(--status-complete)] shadow-[0_0_8px_var(--status-complete)]" />
              <span className="absolute w-2 h-2 rounded-full bg-[var(--status-complete)] animate-ping opacity-50" />
            </div>
            <span className="uppercase tracking-wider transition-colors duration-300 hidden lg:inline" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '10px' }}>
              {t.systemsOnline}
            </span>
          </div>

          {/* Activity Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-dim)] bg-[var(--nebula-dark)]/50 transition-colors duration-300">
            <Activity size={14} className="text-[var(--neon-cyan)]" />
            <span className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider transition-colors duration-300 hidden lg:inline" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              {t.active}
            </span>
          </div>
        </div>
      </div>

      {/* Decorative corner accents */}
      <div className="absolute bottom-0 start-0 w-16 h-[1px] bg-gradient-to-r from-[var(--neon-cyan)]/50 to-transparent rtl:bg-gradient-to-l" />
      <div className="absolute bottom-0 end-0 w-16 h-[1px] bg-gradient-to-l from-[var(--neon-magenta)]/50 to-transparent rtl:bg-gradient-to-r" />
    </header>
  );
}
