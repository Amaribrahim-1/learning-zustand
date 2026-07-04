import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Todo = {
  id: string;
  task: string;
  completed: boolean;
};

type TodoState = {
  todos: Todo[];
  addTodo: (task: string) => void;
  updateTodo: (id: string, newTask: string) => void;
  removeTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
};

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],

      addTodo: (task) =>
        set((state) => ({
          todos: [
            ...state.todos,
            { id: crypto.randomUUID(), task, completed: false },
          ],
        })),

      removeTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),

      updateTodo: (id, newTask) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, task: newTask } : todo,
          ),
        })),

      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo,
          ),
        })),
    }),
    { name: "todos=storage" },
  ),
);
