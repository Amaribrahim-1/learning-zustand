import { Todo as TodoType, useTodoStore } from "@/store/todos-store";
import React, { useState } from "react";

export default function Todo({ todo }: { todo: TodoType }) {
  const { removeTodo, toggleTodo, updateTodo } = useTodoStore();
  const [newText, setNewText] = useState("");
  const [isEditingMode, setIsEditingMode] = useState(false);

  return (
    <li className="flex w-full items-center justify-between gap-3 rounded-2xl border border-zinc-200/70 bg-white/80 px-4 py-3 shadow-sm backdrop-blur transition-all duration-200 hover:shadow-md dark:border-zinc-700/70 dark:bg-zinc-800/80">
      <div className="flex flex-1 items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="h-5 w-5 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
        />
        {isEditingMode ? (
          <input
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-base font-medium text-zinc-900 outline-none ring-0 transition focus:border-blue-400 dark:border-zinc-700 dark:bg-zinc-700 dark:text-zinc-50"
            placeholder="Add a todo"
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          <span
            className={`flex-1 rounded-xl px-3 py-2 text-base font-medium ${
              todo.completed
                ? "text-zinc-400 line-through dark:text-zinc-500"
                : "text-zinc-700 dark:text-zinc-200"
            }`}
          >
            {todo.task}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        {isEditingMode && (
          <button
            className="rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
            onClick={() => {
              updateTodo(todo.id, newText);
              setIsEditingMode(false);
            }}
          >
            Save
          </button>
        )}
        {!isEditingMode && (
          <button
            className="rounded-xl bg-amber-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600"
            onClick={() => setIsEditingMode(true)}
          >
            Edit
          </button>
        )}
        <button
          className="rounded-xl bg-rose-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600"
          onClick={() => removeTodo(todo.id)}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
