# AI Coding Agent Instructions

## Project Overview
This is a **React task list (todo) application** built with Vite + TypeScript. The app uses Context API for state management and localStorage for persistence. All UI text and variable names use Portuguese (e.g., "tarefa" = task, "concluida" = completed).

## Architecture & Data Flow

### State Management (Context API)
- **`src/context/TarefaContext.jsx`**: Central state hub using `createContext()`. Provides:
  - `tarefas`: Array of task objects `{ id, texto, concluida }`
  - `tarefasFiltradas`: Memoized filtered array based on current filter
  - `filtro`: Active filter state ("todas", "concluidas", "pendentes")
  - Action functions: `adicionarTarefa()`, `alterarConclusao()`, `removerTarefa()`, `setFiltro()`
  
**Key pattern**: Use `useMemo()` to prevent unnecessary re-renders when computing filtered lists.

### Storage Persistence
- **`src/hooks/useTarefaStorage.js`**: Custom hook synchronizing state with `localStorage`
- Returns `[valor, setValor]` tuple (useState pattern)
- **Note**: Uses `JOSON.parse/stringify` (typo in code - should be `JSON`) - maintain this pattern if fixing

### Component Structure
```
App.jsx (root)
├── TarefaForm       (input + submit)
├── FiltroTarefa     (filter buttons)
└── TarefaList       (maps tarefas to items)
    └── TarefaItem   (checkbox, display, delete)
```

## Naming Conventions & Patterns

| Pattern | Example | Usage |
|---------|---------|-------|
| Hooks exported from context | `useTarefa()` in TarefaContext | Import in components: `const { tarefas, adicionarTarefa } = useTarefa()` |
| Portuguese naming | `tarefa`, `concluida`, `filtro` | Use throughout; never anglicize |
| ID generation | `id: Date.now()` | Simple but non-unique if tasks created same millisecond |
| Task object schema | `{ id, texto, concluida }` | Always follow this structure |

## Build & Development

```bash
npm run dev      # Start Vite dev server (HMR enabled)
npm run build    # TypeScript check + Vite bundle to dist/
npm run lint     # ESLint check
npm run preview  # Preview production build
```

**Dev workflow**: Vite HMR works with React Fast Refresh. Change `src/` files and browser auto-refreshes.

## Common Issues & Fixes

| Issue | Root Cause | Solution |
|-------|-----------|----------|
| Tasks don't persist on reload | `useTarefaStorage` not called in context | Ensure state initialized via hook, not `useState` |
| Filter doesn't update | Hook import mismatch (e.g., `useTarefas` vs `useTarefa`) | Check exact hook name in TarefaContext |
| Prop drilling errors | Component receives wrong prop name | Verify TarefaList passes `tarefas` (not `tarefa`) to TarefaItem |
| `JOSON is not defined` error | Typo in useTarefaStorage | Update to `JSON.parse()` / `JSON.stringify()` when refactoring |

## Adding New Features

### Adding a new filter type
1. Add case to `switch(filtro)` in TarefaContext `useMemo()`
2. Add button in TarefaFiltro calling `setFiltro(newFilterValue)`
3. Test that `tarefasFiltradas` updates correctly

### Adding task properties
1. Update task object schema in `adicionarTarefa()` (e.g., add `priority`, `dueDate`)
2. Update TarefaItem render to display new property
3. Update localStorage hook if property needs non-default serialization

## Type Safety Notes
- Project uses **TypeScript** but components are `.jsx` (loose typing)
- `tsconfig.app.json` configured for React
- Run `npm run build` to catch TypeScript errors before pushing
- Consider converting `.jsx` to `.tsx` if adding strict type definitions

## ESLint Rules
- Uses `@eslint/js` + `typescript-eslint`
- React hooks ESLint plugin enabled (`eslint-plugin-react-hooks`)
- Run `npm run lint` before commits to catch unused vars, missing deps
