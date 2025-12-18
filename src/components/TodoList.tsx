"use client";

import { useState } from "react";
import { TodoItem } from "@/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Plus, Trash2, Check, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function TodoList() {
  const [todos, setTodos] = useLocalStorage<TodoItem[]>("vibepm-todos", []);
  const [newTodoText, setNewTodoText] = useState("");
  const { t } = useLanguage();

  const addTodo = () => {
    if (newTodoText.trim()) {
      const newTodo: TodoItem = {
        id: crypto.randomUUID(),
        text: newTodoText.trim(),
        completed: false,
      };
      setTodos((prev) => [...prev, newTodo]);
      setNewTodoText("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const remaining = todos.filter((t) => !t.completed).length;
  const completed = todos.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col h-full">
      {/* Stats Bar */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--text-muted)]">
            <span className="text-[var(--neon-cyan)]">{remaining}</span> {t.active_count}
          </span>
          {completed > 0 && (
            <span className="text-xs text-[var(--text-muted)]">
              <span className="text-[var(--status-complete)]">{completed}</span> {t.done}
            </span>
          )}
        </div>
      </div>

      {/* Input Field */}
      <div className="flex gap-2 mb-3 md:mb-4">
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="
            flex-1 bg-[var(--nebula-dark)] text-[var(--text-primary)] text-sm
            px-3 py-2 md:py-2.5 rounded-lg
            border border-[var(--border-dim)]
            placeholder:text-[var(--text-muted)]
            focus:border-[var(--neon-cyan)]
            transition-all duration-200
          "
          placeholder={t.addQuickTask}
        />
        <button
          onClick={addTodo}
          disabled={!newTodoText.trim()}
          className="
            p-2 md:p-2.5 rounded-lg
            bg-gradient-to-r from-[var(--neon-cyan)]/20 to-[var(--neon-purple)]/20
            border border-[var(--border-dim)]
            text-[var(--text-muted)]
            hover:border-[var(--neon-cyan)]/50 hover:text-[var(--neon-cyan)]
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200
            hover:shadow-[0_0_10px_rgba(0,245,255,0.2)]
            active:scale-95
          "
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Todo List */}
      <div className="flex-1 overflow-y-auto space-y-1.5">
        {todos.map((todo, index) => (
          <div
            key={todo.id}
            className="
              group flex items-center gap-3
              py-2 px-2.5 rounded-lg
              hover:bg-[var(--panel-hover)]/50
              transition-all duration-200
            "
            style={{
              animation: 'slide-up 0.3s ease-out',
              animationFillMode: 'backwards',
              animationDelay: `${index * 30}ms`,
            }}
          >
            {/* Custom Checkbox */}
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`
                relative w-5 h-5 rounded-md flex items-center justify-center
                border-2 transition-all duration-300
                ${todo.completed
                  ? "bg-gradient-to-br from-[var(--status-complete)] to-[var(--neon-cyan)] border-transparent shadow-[0_0_10px_rgba(0,255,136,0.4)]"
                  : "border-[var(--text-muted)] hover:border-[var(--neon-cyan)] hover:shadow-[0_0_8px_rgba(0,245,255,0.3)]"
                }
              `}
            >
              {todo.completed && (
                <Check size={12} className="text-[var(--void-black)]" strokeWidth={3} />
              )}
              {/* Glow ring on complete */}
              {todo.completed && (
                <span className="absolute inset-0 rounded-md bg-[var(--status-complete)] animate-ping opacity-20" />
              )}
            </button>

            {/* Todo Text */}
            <span
              className={`
                flex-1 text-sm break-words leading-relaxed
                transition-all duration-300
                ${todo.completed
                  ? "text-[var(--text-muted)] line-through opacity-60"
                  : "text-[var(--text-secondary)]"
                }
              `}
            >
              {todo.text}
            </span>

            {/* Delete Button */}
            <button
              onClick={() => deleteTodo(todo.id)}
              className="
                p-1.5 md:p-1 rounded
                text-[var(--text-muted)]
                hover:text-[var(--neon-magenta)] hover:bg-[var(--neon-magenta)]/10
                md:opacity-0 md:group-hover:opacity-100
                transition-all duration-200
                active:scale-90
              "
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="
              w-12 h-12 rounded-full
              bg-[var(--neon-magenta)]/10
              flex items-center justify-center mb-3
              border border-dashed border-[var(--neon-magenta)]/30
            ">
              <Sparkles size={20} className="text-[var(--neon-magenta)]/50" />
            </div>
            <p
              className="text-xs text-[var(--text-muted)]"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              {t.allClearCommander}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
