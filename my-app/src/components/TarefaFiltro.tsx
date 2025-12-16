import { memo } from "react"

export type Filtro = "all" | "done" | "pending"

interface Props {
  filtroAtual: Filtro
  onChangeFiltro: (filtro: Filtro) => void
}

export const Filters = memo(({ filtroAtual, onChangeFiltro }: Props) => {
  return (
    <div className="filters">
      <button
        onClick={() => onChangeFiltro("all")}
        disabled={filtroAtual === "all"}
      >
        Todas
      </button>

      <button
        onClick={() => onChangeFiltro("done")}
        disabled={filtroAtual === "done"}
      >
        Concluídas
      </button>

      <button
        onClick={() => onChangeFiltro("pending")}
        disabled={filtroAtual === "pending"}
      >
        Pendentes
      </button>
    </div>
  )
})
