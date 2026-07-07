import { useState } from "react";
import { brl, formatDataBR } from "../helpers";
import { STATUS_VENDA } from "../catalogo";
import { Card, Vazio, AcoesMini, Pill, BarraTopo } from "./ui";

export default function Vendas({ vendas, nomeCliente, onNovo, onEditar, onExcluir }) {
  const [f, setF] = useState("Todas");

  const lista = vendas
    .filter((v) => f === "Todas" || v.status === f)
    .sort((a, b) => (b.data || "").localeCompare(a.data || ""));

  return (
    <div>
      <BarraTopo titulo="Vendas" acao="+ Nova venda" onAcao={onNovo}>
        <select className="input input-filtro" value={f} onChange={(e) => setF(e.target.value)}>
          {["Todas", ...STATUS_VENDA].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </BarraTopo>

      {lista.length === 0 ? (
        <Vazio texto="Nenhuma venda neste filtro." />
      ) : (
        <div className="cards">
          {lista.map((v) => (
            <Card key={v.id}>
              <div className="card-top">
                <div>
                  <div className="card-nome">
                    {v.modelo} <span className="ano-suave">{v.ano}</span>
                  </div>
                  <div className="linha-sub">
                    {nomeCliente(v.clienteId)} · {v.cor || "cor não def."}
                  </div>
                </div>
                <AcoesMini
                  onEditar={() => onEditar(v)}
                  onExcluir={() => window.confirm("Excluir venda?") && onExcluir(v.id)}
                />
              </div>
              <div className="venda-foot">
                <div className="linha-valor">{brl(v.valor)}</div>
                <div className="venda-foot-dir">
                  <span className="linha-sub">{v.data ? formatDataBR(v.data) : ""}</span>
                  <Pill status={v.status} />
                </div>
              </div>
              {v.obs && <div className="obs">{v.obs}</div>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
