export type ColumnType = "todo" | "inprogress" | "complete";

export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  taskId: string;
  title: string;
  description?: string;
  column: ColumnType;
  createdAt: number;
  category?: string;
  assignee?: string;
  targetDate?: string;
  priority?: Priority;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface AppData {
  tasks: Task[];
  todos: TodoItem[];
  notes: string;
}

export const COLUMNS: { id: ColumnType; title: string }[] = [
  { id: "todo", title: "Todo" },
  { id: "inprogress", title: "In Progress" },
  { id: "complete", title: "Complete" },
];
