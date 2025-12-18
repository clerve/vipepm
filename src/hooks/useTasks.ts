"use client";

import { useCallback } from "react";
import { Task, ColumnType } from "@/types";
import { useLocalStorage } from "./useLocalStorage";

export function useTasks() {
  const [tasks, setTasks, isLoaded] = useLocalStorage<Task[]>("vibepm-tasks", []);

  const addTask = useCallback(
    (title: string, column: ColumnType, description?: string) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title,
        description,
        column,
        createdAt: Date.now(),
      };
      setTasks((prev) => [...prev, newTask]);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    },
    [setTasks]
  );

  const moveTask = useCallback(
    (id: string, column: ColumnType) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, column } : task))
      );
    },
    [setTasks]
  );

  const getTasksByColumn = useCallback(
    (column: ColumnType) => {
      return tasks.filter((task) => task.column === column);
    },
    [tasks]
  );

  return {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByColumn,
  };
}
