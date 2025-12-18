"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Save } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Notes() {
  const [notes, setNotes] = useLocalStorage<string>("vibepm-notes", "");
  const [localNotes, setLocalNotes] = useState(notes);
  const [isSaving, setIsSaving] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    setLocalNotes(notes);
  }, [notes]);

  const debouncedSave = useCallback(
    (value: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsSaving(true);
      timeoutRef.current = setTimeout(() => {
        setNotes(value);
        setIsSaving(false);
      }, 500);
    },
    [setNotes]
  );

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLocalNotes(value);
    debouncedSave(value);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const charCount = localNotes.length;

  return (
    <div className="flex flex-col h-full">
      {/* Textarea with cosmic styling */}
      <div className="relative flex-1">
        <textarea
          value={localNotes}
          onChange={handleChange}
          className="
            w-full h-full min-h-[120px] md:min-h-0
            bg-[var(--nebula-dark)] text-[var(--text-secondary)] text-sm
            px-3 md:px-4 py-2.5 md:py-3 rounded-lg
            border border-[var(--border-dim)]
            placeholder:text-[var(--text-muted)] placeholder:italic
            focus:border-[var(--neon-purple)]
            focus:shadow-[0_0_15px_rgba(157,78,221,0.15)]
            transition-all duration-300
            leading-relaxed
          "
          placeholder={t.logYourThoughts}
          style={{ fontFamily: 'Exo 2, sans-serif' }}
        />

        {/* Corner decorations */}
        <div className="absolute top-0 start-0 w-3 h-3 border-s-2 border-t-2 border-[var(--neon-purple)]/30 rounded-ss-lg pointer-events-none" />
        <div className="absolute top-0 end-0 w-3 h-3 border-e-2 border-t-2 border-[var(--neon-purple)]/30 rounded-se-lg pointer-events-none" />
        <div className="absolute bottom-0 start-0 w-3 h-3 border-s-2 border-b-2 border-[var(--neon-purple)]/30 rounded-es-lg pointer-events-none" />
        <div className="absolute bottom-0 end-0 w-3 h-3 border-e-2 border-b-2 border-[var(--neon-purple)]/30 rounded-ee-lg pointer-events-none" />
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between mt-2 px-1">
        <span className="text-[10px] text-[var(--text-muted)]">
          {charCount} {t.chars}
        </span>

        {/* Save indicator */}
        <div className="flex items-center gap-1.5">
          {isSaving ? (
            <>
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--neon-cyan)] animate-pulse" />
              <span className="text-[10px] text-[var(--neon-cyan)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {t.syncing}
              </span>
            </>
          ) : (
            <>
              <Save size={10} className="text-[var(--status-complete)]" />
              <span className="text-[10px] text-[var(--text-muted)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {t.saved}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
