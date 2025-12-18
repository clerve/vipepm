"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task, Priority } from "@/types";
import { Trash2, GripVertical, ChevronRight, Calendar, User, Tag, Flag } from "lucide-react";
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
  const [editCategory, setEditCategory] = useState(task.category || "");
  const [editAssignee, setEditAssignee] = useState(task.assignee || "");
  const [editTargetDate, setEditTargetDate] = useState(task.targetDate || "");
  const [editPriority, setEditPriority] = useState<Priority | "">(task.priority || "");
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
        category: editCategory.trim() || undefined,
        assignee: editAssignee.trim() || undefined,
        targetDate: editTargetDate || undefined,
        priority: editPriority || undefined,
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
      setEditCategory(task.category || "");
      setEditAssignee(task.assignee || "");
      setEditTargetDate(task.targetDate || "");
      setEditPriority(task.priority || "");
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
            px-3 py-2 rounded-lg h-16
            border border-[var(--border-dim)]
            focus:border-[var(--neon-cyan)]
            transition-all duration-200
          "
          placeholder={t.missionDetails}
        />

        {/* Task ID (read-only) */}
        {task.taskId && (
          <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-muted)]">
            <span className="px-2 py-0.5 rounded bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              {task.taskId}
            </span>
          </div>
        )}

        {/* Detail Fields Grid */}
        <div className="grid grid-cols-2 gap-2 mt-2">
          <input
            type="text"
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            className="
              bg-[var(--nebula-dark)] text-[var(--text-secondary)] text-xs
              px-2 py-1.5 rounded-lg
              border border-[var(--border-dim)]
              focus:border-[var(--neon-cyan)]
              transition-all duration-200
            "
            placeholder={t.category}
          />
          <input
            type="text"
            value={editAssignee}
            onChange={(e) => setEditAssignee(e.target.value)}
            className="
              bg-[var(--nebula-dark)] text-[var(--text-secondary)] text-xs
              px-2 py-1.5 rounded-lg
              border border-[var(--border-dim)]
              focus:border-[var(--neon-cyan)]
              transition-all duration-200
            "
            placeholder={t.assignee}
          />
          <input
            type="date"
            value={editTargetDate}
            onChange={(e) => setEditTargetDate(e.target.value)}
            className="
              bg-[var(--nebula-dark)] text-[var(--text-secondary)] text-xs
              px-2 py-1.5 rounded-lg
              border border-[var(--border-dim)]
              focus:border-[var(--neon-cyan)]
              transition-all duration-200
            "
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value as Priority | "")}
            className="
              bg-[var(--nebula-dark)] text-[var(--text-secondary)] text-xs
              px-2 py-1.5 rounded-lg
              border border-[var(--border-dim)]
              focus:border-[var(--neon-cyan)]
              transition-all duration-200
            "
          >
            <option value="">{t.priority}</option>
            <option value="low">{t.priorityLow}</option>
            <option value="medium">{t.priorityMedium}</option>
            <option value="high">{t.priorityHigh}</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-3">
          <button
            onClick={() => {
              setEditTitle(task.title);
              setEditDescription(task.description || "");
              setEditCategory(task.category || "");
              setEditAssignee(task.assignee || "");
              setEditTargetDate(task.targetDate || "");
              setEditPriority(task.priority || "");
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
          {/* Title row with Task ID */}
          <div className="flex items-center gap-2">
            <ChevronRight
              size={12}
              className="text-[var(--neon-cyan)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 rtl:rotate-180 flex-shrink-0"
            />
            {task.taskId && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--neon-cyan)]/10 text-[var(--neon-cyan)] flex-shrink-0" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {task.taskId}
              </span>
            )}
            <p className="text-sm text-[var(--text-primary)] break-words leading-relaxed">
              {task.title}
            </p>
          </div>

          {task.description && (
            <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-2 break-words ps-5">
              {task.description}
            </p>
          )}

          {/* Task Details Badges */}
          {(task.category || task.assignee || task.targetDate || task.priority) && (
            <div className="flex flex-wrap items-center gap-1.5 mt-2 ps-5">
              {task.priority && (
                <span className={`
                  text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1
                  ${task.priority === 'high' ? 'bg-[var(--neon-magenta)]/15 text-[var(--neon-magenta)]' :
                    task.priority === 'medium' ? 'bg-[var(--status-todo)]/15 text-[var(--status-todo)]' :
                    'bg-[var(--text-muted)]/15 text-[var(--text-muted)]'}
                `}>
                  <Flag size={10} />
                  {task.priority === 'high' ? t.priorityHigh : task.priority === 'medium' ? t.priorityMedium : t.priorityLow}
                </span>
              )}
              {task.category && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--neon-purple)]/15 text-[var(--neon-purple)] flex items-center gap-1">
                  <Tag size={10} />
                  {task.category}
                </span>
              )}
              {task.assignee && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--neon-blue)]/15 text-[var(--neon-blue)] flex items-center gap-1">
                  <User size={10} />
                  {task.assignee}
                </span>
              )}
              {task.targetDate && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--status-progress)]/15 text-[var(--status-progress)] flex items-center gap-1">
                  <Calendar size={10} />
                  {task.targetDate}
                </span>
              )}
            </div>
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
