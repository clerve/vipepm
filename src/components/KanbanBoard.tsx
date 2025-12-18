"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { useState } from "react";
import { Column } from "./Column";
import { TaskCard } from "./TaskCard";
import { useTasks } from "@/hooks/useTasks";
import { COLUMNS, Task, ColumnType } from "@/types";
import { Loader2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function KanbanBoard() {
  const {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByColumn,
  } = useTasks();

  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const { t } = useLanguage();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find((t) => t.id === activeId);
    if (!activeTask) return;

    // Check if over is a column
    const isOverColumn = COLUMNS.some((col) => col.id === overId);
    if (isOverColumn) {
      const newColumn = overId as ColumnType;
      if (activeTask.column !== newColumn) {
        moveTask(activeId, newColumn);
      }
      return;
    }

    // Over is a task
    const overTask = tasks.find((t) => t.id === overId);
    if (overTask && activeTask.column !== overTask.column) {
      moveTask(activeId, overTask.column);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find((t) => t.id === activeId);
    if (!activeTask) return;

    // Check if dropped on a column
    const isOverColumn = COLUMNS.some((col) => col.id === overId);
    if (isOverColumn) {
      const newColumn = overId as ColumnType;
      if (activeTask.column !== newColumn) {
        moveTask(activeId, newColumn);
      }
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          {/* Loading spinner with glow */}
          <div className="relative">
            <Loader2
              size={40}
              className="text-[var(--neon-cyan)] animate-spin"
              style={{ filter: 'drop-shadow(0 0 10px var(--neon-cyan))' }}
            />
            <div className="absolute inset-0 animate-ping opacity-30">
              <Loader2 size={40} className="text-[var(--neon-cyan)]" />
            </div>
          </div>
          <p
            className="text-sm text-[var(--text-muted)] uppercase tracking-widest"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            {t.initializingSystems}
          </p>
        </div>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex-1 flex gap-3 md:gap-5 p-3 md:p-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory md:snap-none">
        {/* Decorative grid background */}
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.02] hidden md:block"
          style={{
            backgroundImage: `
              linear-gradient(var(--neon-cyan) 1px, transparent 1px),
              linear-gradient(90deg, var(--neon-cyan) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            id={column.id}
            title={column.title}
            tasks={getTasksByColumn(column.id)}
            onAddTask={addTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        ))}
      </div>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeTask && (
          <div
            className="rotate-3 scale-105"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(0, 245, 255, 0.4))',
            }}
          >
            <TaskCard
              task={activeTask}
              onUpdate={() => {}}
              onDelete={() => {}}
            />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
