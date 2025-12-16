import { TarefaProvider } from "./context/TarefaContext";
import { TarefaForm } from "./components/TarefaForm";
import { TarefaList } from "./components/TarefaList";


export default function App() {
  return (
    <TarefaProvider>
      <div className="app-container">
        <div className="card">
          <h1>Lista de Tarefas</h1>
          <TarefaForm />
          <TarefaList />
        </div>
      </div>
    </TarefaProvider>
  );
}