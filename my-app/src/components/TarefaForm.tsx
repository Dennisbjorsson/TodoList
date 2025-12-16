import { useState } from "react";
import { useTarefas } from "../context/TarefaContext";


export function TarefaForm() {
const [text, setText] = useState("");
const { addTarefa } = useTarefas();


function handleSubmit(e: React.FormEvent) {
e.preventDefault();
if (!text.trim()) return;
addTarefa(text);
setText("");
}


return (
<form onSubmit={handleSubmit} className="from">
<input
value={text}
onChange={e => setText(e.target.value)}
placeholder="Nova tarefa"
/>
<button className="btn-primary">Adicionar</button>
</form>
);
}