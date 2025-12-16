import { memo } from "react";
import type { Tarefa } from "../types/tarefa";
import { useTarefas } from "../context/TarefaContext";


interface Props {
todo: Tarefa;
}


export const TarefaItem = memo(({ todo }: Props) => {
const { toggleTarefa, removeTarefa } = useTarefas();


return (
<div className= {`tack-item ${todo.completed ? "completed": ""}`}>
<span
onClick={() => toggleTarefa(todo.id)}
style={{ textDecoration: todo.completed ? "line-through" : "none" }}
>
{todo.text}
</span>
<button onClick={() => removeTarefa(todo.id)}>❌</button>
</div>
);
});