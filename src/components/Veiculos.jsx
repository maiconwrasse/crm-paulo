import { useState } from "react";
import { brl } from "../helpers";
import { Card, Vazio, AcoesMini, BarraTopo } from "./ui";

export default function Veiculos({ veiculos, onNovo, onEditar, onExcluir }) {
  const [cat, setCat] = useState("Todas");

  const categorias = ["Todas", ...Array.from(new Set(veiculos.map((v) => v.categoria))).sort()];
  const lista = veiculos
    .filter((v) => cat === "Todas" || v.categoria === cat)
    .sort((a, b) => (a.modelo || "").localeCompare(b.modelo || ""));

  return (
    <div>
      <BarraTopo titulo="Veículos" acao="+ Adicionar veículo" onAcao={onNovo}>
        <select className="input input-filtro" value={cat} onChange={(e) => setCat(e.target.value)}>
          {categorias.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </BarraTopo>

      <div className="hint">
        Linha Volkswagen atual já pré-cadastrada. Edite ano, cor e preço, ou adicione novos
        modelos, marcas e cores — tudo fica salvo.
      </div>

      {lista.length === 0 ? (
        <Vazio texto="Nenhum veículo neste filtro." />
      ) : (
        <div className="cards">
          {lista.map((v) => (
            <Card key={v.id}>
              <div className="card-top">
                <div>
                  <div className="card-nome">
                    {v.marca} {v.modelo}
                  </div>
                  <div className="linha-sub">
                    {v.categoria} · {v.ano} · {v.cor}
                  </div>
                </div>
                <AcoesMini
                  onEditar={() => onEditar(v)}
                  onExcluir={() => window.confirm("Remover veículo?") && onExcluir(v.id)}
                />
              </div>
              {v.preco ? <div className="linha-valor mt6">{brl(v.preco)}</div> : null}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
