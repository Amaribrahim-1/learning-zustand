"use client";
import { useTodoStore } from "../store/todos-store";
import Todo from "./Todo";

function TodoList() {
  const { todos } = useTodoStore();

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-zinc-200/70 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-900/70">
      <ul className="flex w-full flex-col gap-3">
        {todos.map((todo) => (
          <Todo todo={todo} key={todo.id} />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
