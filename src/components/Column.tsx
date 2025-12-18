"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Task, ColumnType } from "@/types";
import { TaskCard } from "./TaskCard";
import { Plus, Circle, Loader, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ColumnProps {
  id: ColumnType;
  title: string;
  tasks: Task[];
  onAddTask: (title: string, column: ColumnType) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

const columnConfig: Record<ColumnType, { icon: typeof Circle; color: string; glowColor: string }> = {
  todo: {
    icon: Circle,
    color: "var(--status-todo)",
    glowColor: "rgba(255, 107, 53, 0.3)",
  },
  inprogress: {
    icon: Loader,
    color: "var(--status-progress)",
    glowColor: "rgba(0, 245, 255, 0.3)",
  },
  complete: {
    icon: CheckCircle2,
    color: "var(--status-complete)",
    glowColor: "rgba(0, 255, 136, 0.3)",
  },
};

export function Column({
  id,
  title,
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const { t } = useLanguage();

  const { setNodeRef, isOver } = useDroppable({ id });
  const config = columnConfig[id];
  const Icon = config.icon;

  // Get translated title
  const getTranslatedTitle = () => {
    switch (id) {
      case 'todo': return t.todo;
      case 'inprogress': return t.inProgress;
      case 'complete': return t.complete;
      default: return title;
    }
  };

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle.trim(), id);
      setNewTaskTitle("");
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
    if (e.key === "Escape") {
      setNewTaskTitle("");
      setIsAdding(false);
    }
  };

  return (
    <div
      className={`
        flex-shrink-0 flex flex-col rounded-xl
        w-[85vw] sm:w-[320px] md:flex-1 md:min-w-[280px] md:max-w-[380px]
        snap-center md:snap-align-none
        bg-gradient-to-b from-[var(--panel-dark)]/90 to-[var(--nebula-dark)]/80
        border backdrop-blur-sm
        transition-all duration-300 ease-out
        ${isOver
          ? "border-[var(--neon-cyan)]/60 shadow-[0_0_30px_rgba(0,245,255,0.15)]"
          : "border-[var(--border-dim)]"
        }
      `}
      style={{
        animation: 'slide-up 0.4s ease-out',
        animationFillMode: 'backwards',
        animationDelay: id === 'todo' ? '0ms' : id === 'inprogress' ? '100ms' : '200ms',
      }}
    >
      {/* Column Header */}
      <div className="relative px-3 md:px-4 py-3 md:py-4 border-b border-[var(--border-dim)]">
        {/* Top accent line */}
        <div
          className="absolute top-0 left-3 right-3 md:left-4 md:right-4 h-[2px] rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${config.color}, transparent)`,
            boxShadow: `0 0 10px ${config.glowColor}`,
          }}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Status icon with glow */}
            <div
              className="relative p-1.5 rounded-lg"
              style={{
                background: `${config.color}15`,
                boxShadow: `0 0 12px ${config.glowColor}`,
              }}
            >
              <Icon
                size={16}
                style={{ color: config.color }}
                className={id === 'inprogress' ? 'animate-spin' : ''}
              />
            </div>

            <h2
              className="text-sm font-medium uppercase tracking-wider"
              style={{
                fontFamily: 'Orbitron, sans-serif',
                color: 'var(--text-primary)',
              }}
            >
              {getTranslatedTitle()}
            </h2>

            {/* Task count badge */}
            <span
              className="text-xs px-2 py-0.5 rounded-full border"
              style={{
                color: config.color,
                borderColor: `${config.color}40`,
                background: `${config.color}10`,
              }}
            >
              {tasks.length}
            </span>
          </div>

          {/* Add button */}
          <button
            onClick={() => setIsAdding(true)}
            className="
              p-1.5 rounded-lg
              text-[var(--text-muted)] hover:text-[var(--neon-cyan)]
              border border-transparent hover:border-[var(--border-glow)]
              transition-all duration-200
              hover:bg-[var(--neon-cyan)]/10
              hover:shadow-[0_0_10px_rgba(0,245,255,0.2)]
            "
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Tasks Container */}
      <div
        ref={setNodeRef}
        className="flex-1 px-2 md:px-3 py-2 md:py-3 space-y-2 overflow-y-auto min-h-[150px] md:min-h-[200px]"
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task, index) => (
            <div
              key={task.id}
              style={{
                animation: 'slide-up 0.3s ease-out',
                animationFillMode: 'backwards',
                animationDelay: `${index * 50}ms`,
              }}
            >
              <TaskCard
                task={task}
                onUpdate={onUpdateTask}
                onDelete={onDeleteTask}
              />
            </div>
          ))}
        </SortableContext>

        {/* Add Task Form */}
        {isAdding && (
          <div
            className="
              bg-[var(--panel-dark)] rounded-lg p-3
              border border-[var(--neon-cyan)]/30
              shadow-[0_0_20px_rgba(0,245,255,0.1)]
            "
            style={{ animation: 'slide-up 0.2s ease-out' }}
          >
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!newTaskTitle.trim()) {
                  setIsAdding(false);
                }
              }}
              className="
                w-full bg-[var(--nebula-dark)] text-[var(--text-primary)] text-sm
                px-3 py-2 rounded-lg
                border border-[var(--border-dim)]
                placeholder:text-[var(--text-muted)]
                focus:border-[var(--neon-cyan)] focus:shadow-[0_0_10px_rgba(0,245,255,0.2)]
                transition-all duration-200
              "
              placeholder={t.enterMissionObjective}
              autoFocus
            />
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => {
                  setNewTaskTitle("");
                  setIsAdding(false);
                }}
                className="
                  text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)]
                  px-3 py-1.5 rounded-lg
                  border border-[var(--border-dim)] hover:border-[var(--text-muted)]
                  transition-all duration-200
                "
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                {t.abort}
              </button>
              <button
                onClick={handleAddTask}
                className="
                  text-xs text-[var(--void-black)]
                  px-3 py-1.5 rounded-lg
                  bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)]
                  hover:shadow-[0_0_15px_rgba(0,245,255,0.4)]
                  transition-all duration-200
                "
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                {t.deploy}
              </button>
            </div>
          </div>
        )}

        {/* Empty state */}
        {tasks.length === 0 && !isAdding && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div
              className="w-12 h-12 rounded-full border-2 border-dashed flex items-center justify-center mb-3"
              style={{ borderColor: `${config.color}30` }}
            >
              <Icon size={20} style={{ color: `${config.color}50` }} />
            </div>
            <p className="text-xs text-[var(--text-muted)]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              {t.noMissionsQueued}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
