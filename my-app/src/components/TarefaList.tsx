import { useState, useMemo } from "react";
import { useTarefas } from "../context/TarefaContext";
import { TarefaItem } from "./TarefaItem";


export function TarefaList() {
const { todos } = useTarefas();
const [filter, setFilter] = useState("all");


const filteredTarefas = useMemo(() => {
if (filter === "done") return todos.filter(t => t.completed);
if (filter === "pending") return todos.filter(t => !t.completed);
return todos;
}, [todos, filter]);


return (
<div>
<div className="flex gap-2">
<button onClick={() => setFilter("all")}>Todas</button>
<button onClick={() => setFilter("done")}>Concluídas</button>
<button onClick={() => setFilter("pending")}>Pendentes</button>
</div>


{filteredTarefas.map(todo => (
<TarefaItem key={todo.id} todo={todo} />
))}
</div>
);


}