"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "@/types";
import { Trash2, GripVertical, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || "");
  const { t } = useLanguage();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      });
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === "Escape") {
      setEditTitle(task.title);
      setEditDescription(task.description || "");
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="
          bg-[var(--panel-dark)] rounded-lg p-3
          border border-[var(--neon-cyan)]/40
          shadow-[0_0_20px_rgba(0,245,255,0.15)]
        "
      >
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="
            w-full bg-[var(--nebula-dark)] text-[var(--text-primary)] text-sm
            px-3 py-2 rounded-lg mb-2
            border border-[var(--border-dim)]
            focus:border-[var(--neon-cyan)]
            transition-all duration-200
          "
          placeholder={t.missionTitle}
          autoFocus
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          onKeyDown={handleKeyDown}
          className="
            w-full bg-[var(--nebula-dark)] text-[var(--text-secondary)] text-sm
            px-3 py-2 rounded-lg h-20
            border border-[var(--border-dim)]
            focus:border-[var(--neon-cyan)]
            transition-all duration-200
          "
          placeholder={t.missionDetails}
        />
        <div className="flex justify-end gap-2 mt-3">
          <button
            onClick={() => {
              setEditTitle(task.title);
              setEditDescription(task.description || "");
              setIsEditing(false);
            }}
            className="
              text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)]
              px-3 py-1.5 rounded-lg
              border border-[var(--border-dim)] hover:border-[var(--text-muted)]
              transition-all duration-200
            "
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            {t.cancel}
          </button>
          <button
            onClick={handleSave}
            className="
              text-xs text-[var(--void-black)]
              px-3 py-1.5 rounded-lg
              bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)]
              hover:shadow-[0_0_15px_rgba(0,245,255,0.4)]
              transition-all duration-200
            "
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            {t.save}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        group relative rounded-lg p-2.5 md:p-3 cursor-pointer
        bg-gradient-to-br from-[var(--panel-dark)] to-[var(--nebula-dark)]
        border border-[var(--border-dim)]
        hover:border-[var(--border-glow)]
        hover:shadow-[0_0_15px_rgba(0,245,255,0.1)]
        transition-all duration-300 ease-out
        ${isDragging ? "opacity-50 shadow-[0_0_30px_rgba(0,245,255,0.3)] scale-105" : ""}
      `}
      onClick={() => setIsEditing(true)}
    >
      {/* Hover glow effect */}
      <div className="
        absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100
        bg-gradient-to-r from-[var(--neon-cyan)]/5 to-[var(--neon-purple)]/5
        transition-opacity duration-300
        pointer-events-none
      " />

      {/* Left accent bar */}
      <div className="
        absolute start-0 top-2 bottom-2 w-[2px] rounded-full
        bg-gradient-to-b from-[var(--neon-cyan)]/60 to-[var(--neon-purple)]/60
        opacity-0 group-hover:opacity-100
        transition-opacity duration-300
      " />

      <div className="flex items-start gap-2 relative">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="
            mt-0.5 p-1 -ms-1
            text-[var(--text-muted)] hover:text-[var(--neon-cyan)]
            cursor-grab active:cursor-grabbing
            opacity-0 group-hover:opacity-100
            transition-all duration-200
            hover:bg-[var(--neon-cyan)]/10 rounded
          "
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical size={14} />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <ChevronRight
              size={12}
              className="text-[var(--neon-cyan)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 rtl:rotate-180"
            />
            <p className="text-sm text-[var(--text-primary)] break-words leading-relaxed">
              {task.title}
            </p>
          </div>
          {task.description && (
            <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-2 break-words ps-5">
              {task.description}
            </p>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="
            p-1.5 rounded-lg
            text-[var(--text-muted)]
            hover:text-[var(--neon-magenta)] hover:bg-[var(--neon-magenta)]/10
            opacity-0 group-hover:opacity-100
            transition-all duration-200
          "
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Bottom timestamp accent */}
      <div className="
        absolute bottom-0 left-3 right-3 h-[1px]
        bg-gradient-to-r from-transparent via-[var(--border-dim)] to-transparent
        opacity-0 group-hover:opacity-100
        transition-opacity duration-300
      " />
    </div>
  );
}
