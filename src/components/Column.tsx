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

const columnConfig: Record<ColumnType, { icon: typeof Circle; color: string; bgColor: string }> = {
  todo: {
    icon: Circle,
    color: "var(--status-todo)",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
  },
  inprogress: {
    icon: Loader,
    color: "var(--status-progress)",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
  },
  complete: {
    icon: CheckCircle2,
    color: "var(--status-complete)",
    bgColor: "bg-green-50 dark:bg-green-900/20",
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
    if (e.key === "Enter") handleAddTask();
    if (e.key === "Escape") {
      setNewTaskTitle("");
      setIsAdding(false);
    }
  };

  return (
    <div
      className={`
        flex-shrink-0 w-80 flex flex-col rounded-xl
        bg-[var(--bg-tertiary)]
        transition-all duration-200
        ${isOver ? "ring-2 ring-[var(--primary)] ring-opacity-50" : ""}
      `}
    >
      {/* Column Header */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="p-1.5 rounded-lg"
            style={{ backgroundColor: `${config.color}15` }}
          >
            <Icon
              size={16}
              style={{ color: config.color }}
              className={id === 'inprogress' ? 'animate-spin' : ''}
            />
          </div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            {getTranslatedTitle()}
          </h3>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{
              backgroundColor: `${config.color}15`,
              color: config.color,
            }}
          >
            {tasks.length}
          </span>
        </div>

        <button
          onClick={() => setIsAdding(true)}
          className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--bg-hover)] transition-colors"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Tasks List */}
      <div
        ref={setNodeRef}
        className="flex-1 px-3 pb-3 space-y-3 overflow-y-auto min-h-[200px]"
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))}
        </SortableContext>

        {/* Add Task Form */}
        {isAdding && (
          <div className="bg-[var(--bg-secondary)] rounded-xl p-3 border-2 border-dashed border-[var(--primary)]">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!newTaskTitle.trim()) setIsAdding(false);
              }}
              className="w-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] text-sm px-3 py-2 rounded-lg border border-[var(--border-light)]"
              placeholder={t.enterMissionObjective}
              autoFocus
            />
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => {
                  setNewTaskTitle("");
                  setIsAdding(false);
                }}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] px-3 py-1.5 rounded-lg border border-[var(--border-light)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleAddTask}
                disabled={!newTaskTitle.trim()}
                className="text-xs text-white px-3 py-1.5 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {t.deploy}
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {tasks.length === 0 && !isAdding && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div
              className="w-12 h-12 rounded-full border-2 border-dashed flex items-center justify-center mb-3"
              style={{ borderColor: `${config.color}40` }}
            >
              <Icon size={20} style={{ color: `${config.color}60` }} />
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              {t.noMissionsQueued}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
