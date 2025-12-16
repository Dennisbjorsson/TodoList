import { createContext, useContext, useMemo } from "react";
import type { ReactNode} from "react";
import type { Tarefa } from "../types/tarefa";
import { useLocalStorage } from "../hooks/useTarefaStorage";


interface TarefaContextType {
todos: Tarefa[];
addTarefa: (text: string) => void;
toggleTarefa: (id: number) => void;
removeTarefa: (id: number) => void;
}


const TarefaContext = createContext<TarefaContextType | null>(null);


export function TarefaProvider({ children }: { children: ReactNode }) {
const [todos, setTarefas] = useLocalStorage<Tarefa[]>("todos", []);


const addTarefa = (text: string) => {
setTarefas([...todos, { id: Date.now(), text, completed: false }]);
};


const toggleTarefa = (id: number) => {
setTarefas(
todos.map(todo =>
todo.id === id ? { ...todo, completed: !todo.completed } : todo
)
);
};


const removeTarefa = (id: number) => {
setTarefas(todos.filter(todo => todo.id !== id));
};


const value = useMemo(() => ({
todos,
addTarefa,
toggleTarefa,
removeTarefa,
}), [todos]);


return <TarefaContext.Provider value={value}>{children}</TarefaContext.Provider>;
}


export const useTarefas = () => {
const context = useContext(TarefaContext);
if (!context) throw new Error("useTarefas deve ser usado dentro do TarefaProvider");
return context;
};