import TodoInput from "@/components/TodoInput";
import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.14),_transparent_45%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-10 font-sans dark:bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.18),_transparent_45%),linear-gradient(135deg,_#09090b_0%,_#111827_100%)]">
      <div className="flex w-full max-w-3xl flex-col items-center gap-5 rounded-[2rem] border border-zinc-200/70 bg-white/80 px-6 py-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.35)] backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-900/80 sm:px-8 sm:py-10">
        <div className="text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">
            Daily Planner
          </p>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Add a todo
          </h1>
        </div>
        <TodoInput />
        <TodoList />
      </div>
    </main>
  );
}
