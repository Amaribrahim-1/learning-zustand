# Next.js + Zustand Todo App (Learning Playground) 🚀

This is a **mini educational project** built exclusively to explore, test, and demonstrate global state management using **Zustand** within a **Next.js** and **TypeScript** environment.

> 💡 **Note:** This is a lightweight "proof-of-concept" / playground project meant to showcase state management mechanics, separate from my production-ready and complex applications.

---

## 🛠️ Tech Stack

- **Framework:** Next.js
- **State Management:** Zustand
- **Language:** TypeScript
- **Styling:** Tailwind CSS

---

## 🧠 What I Focused On (Zustand Features)

Instead of overcomplicating the UI, the main goal was to implement clean and efficient state handling:

- **Global Store:** Created a fully typed custom hook (`useTodoStore`) handling all CRUD actions.
- **State Persistence:** Integrated Zustand's `persist` middleware to automatically sync the state with `localStorage` (handling Next.js SSR hydration properly).
- **Immutability:** Followed immutable state update patterns using the spread operator (`...`) and non-mutating array methods like `.map()` and `.filter()`.
- **TypeScript Integration:** Strict typing for the state structure, action payloads, and store creator hooks.
