"use client";

import { useTodoStore } from "@/store/todos-store";
import { useState } from "react";

export default function TodoInput() {
  const [text, setText] = useState("");
  const { addTodo } = useTodoStore();

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-zinc-200/70 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-900/70">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-base font-medium text-zinc-900 outline-none transition focus:border-blue-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
          placeholder="Add a todo"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-sky-600 hover:to-blue-700"
          onClick={() => {
            addTodo(text);
            setText("");
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
}
