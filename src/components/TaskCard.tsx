"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task, Priority } from "@/types";
import { Trash2, GripVertical, Calendar, User, Tag, Flag } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  default: { bg: "bg-[var(--category-blue)]/10", text: "text-[var(--category-blue)]" },
  design: { bg: "bg-[var(--category-purple)]/10", text: "text-[var(--category-purple)]" },
  development: { bg: "bg-[var(--category-green)]/10", text: "text-[var(--category-green)]" },
  marketing: { bg: "bg-[var(--category-orange)]/10", text: "text-[var(--category-orange)]" },
  hr: { bg: "bg-[var(--category-pink)]/10", text: "text-[var(--category-pink)]" },
};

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

  const resetAndClose = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditCategory(task.category || "");
    setEditAssignee(task.assignee || "");
    setEditTargetDate(task.targetDate || "");
    setEditPriority(task.priority || "");
    setIsEditing(false);
  };

  const getCategoryColor = (cat: string) => {
    const key = cat.toLowerCase();
    return categoryColors[key] || categoryColors.default;
  };

  if (isEditing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-[var(--bg-secondary)] rounded-xl p-4 border-2 border-[var(--primary)] shadow-lg"
      >
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] text-sm px-3 py-2 rounded-lg mb-3 border border-[var(--border-light)]"
          placeholder={t.missionTitle}
          autoFocus
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-sm px-3 py-2 rounded-lg h-16 mb-3 border border-[var(--border-light)]"
          placeholder={t.missionDetails}
        />

        {/* Task ID */}
        {task.taskId && (
          <div className="mb-3">
            <span className="text-xs px-2 py-1 rounded-md bg-[var(--primary-light)] text-[var(--primary)] font-medium">
              {task.taskId}
            </span>
          </div>
        )}

        {/* Fields Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <input
            type="text"
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            className="bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-xs px-3 py-2 rounded-lg border border-[var(--border-light)]"
            placeholder={t.category}
          />
          <input
            type="text"
            value={editAssignee}
            onChange={(e) => setEditAssignee(e.target.value)}
            className="bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-xs px-3 py-2 rounded-lg border border-[var(--border-light)]"
            placeholder={t.assignee}
          />
          <input
            type="date"
            value={editTargetDate}
            onChange={(e) => setEditTargetDate(e.target.value)}
            className="bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-xs px-3 py-2 rounded-lg border border-[var(--border-light)]"
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value as Priority | "")}
            className="bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-xs px-3 py-2 rounded-lg border border-[var(--border-light)]"
          >
            <option value="">{t.priority}</option>
            <option value="low">{t.priorityLow}</option>
            <option value="medium">{t.priorityMedium}</option>
            <option value="high">{t.priorityHigh}</option>
          </select>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={resetAndClose}
            className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] px-3 py-1.5 rounded-lg border border-[var(--border-light)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            {t.cancel}
          </button>
          <button
            onClick={handleSave}
            className="text-xs text-white px-3 py-1.5 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] transition-colors"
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
        group relative bg-[var(--bg-secondary)] rounded-xl p-4 cursor-pointer
        border border-[var(--border-light)]
        hover:border-[var(--border-medium)] hover:shadow-md
        transition-all duration-200
        ${isDragging ? "opacity-50 shadow-lg scale-105" : ""}
      `}
      onClick={() => setIsEditing(true)}
    >
      {/* Drag Handle */}
      <button
        {...attributes}
        {...listeners}
        className="absolute top-3 end-3 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical size={16} />
      </button>

      {/* Badges Row */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
        {task.taskId && (
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-[var(--primary-light)] text-[var(--primary)] font-medium">
            {task.taskId}
          </span>
        )}
        {task.category && (
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${getCategoryColor(task.category).bg} ${getCategoryColor(task.category).text}`}>
            {task.category}
          </span>
        )}
      </div>

      {/* Title */}
      <h4 className="text-sm font-medium text-[var(--text-primary)] mb-1 pe-6">
        {task.title}
      </h4>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      {/* Meta Row */}
      {(task.assignee || task.targetDate || task.priority) && (
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-light)]">
          {task.priority && (
            <span className={`
              flex items-center gap-1 text-[10px] font-medium
              ${task.priority === 'high' ? 'text-[var(--priority-high)]' :
                task.priority === 'medium' ? 'text-[var(--priority-medium)]' :
                'text-[var(--priority-low)]'}
            `}>
              <Flag size={10} />
              {task.priority === 'high' ? t.priorityHigh : task.priority === 'medium' ? t.priorityMedium : t.priorityLow}
            </span>
          )}
          {task.assignee && (
            <span className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
              <User size={10} />
              {task.assignee}
            </span>
          )}
          {task.targetDate && (
            <span className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
              <Calendar size={10} />
              {task.targetDate}
            </span>
          )}
        </div>
      )}

      {/* Delete Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }}
        className="absolute bottom-3 end-3 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--priority-high)] hover:bg-[var(--priority-high)]/10 opacity-0 group-hover:opacity-100 transition-all"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
