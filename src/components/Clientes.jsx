import { useState } from "react";
import { formatDiaMes } from "../helpers";
import { Card, Vazio, AcoesMini, BtnWpp, BarraTopo } from "./ui";

export default function Clientes({ clientes, onNovo, onEditar, onExcluir }) {
  const [busca, setBusca] = useState("");

  const filtro = clientes
    .filter(
      (c) =>
        (c.nome || "").toLowerCase().includes(busca.toLowerCase()) ||
        (c.cidade || "").toLowerCase().includes(busca.toLowerCase())
    )
    .sort((a, b) => (a.nome || "").localeCompare(b.nome || ""));

  return (
    <div>
      <BarraTopo titulo="Clientes" acao="+ Novo cliente" onAcao={onNovo}>
        <input
          className="input input-busca"
          placeholder="Buscar por nome ou cidade…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </BarraTopo>

      {filtro.length === 0 ? (
        <Vazio texto="Nenhum cliente encontrado. Cadastre o primeiro." />
      ) : (
        <div className="cards">
          {filtro.map((c) => (
            <Card key={c.id}>
              <div className="card-top">
                <div>
                  <div className="card-nome">{c.nome}</div>
                  <div className="linha-sub">
                    {[c.cidade, c.email].filter(Boolean).join(" · ") || "—"}
                  </div>
                </div>
                <AcoesMini
                  onEditar={() => onEditar(c)}
                  onExcluir={() => window.confirm("Excluir cliente?") && onExcluir(c.id)}
                />
              </div>

              {c.nascimento && (
                <div className="chip-row">
                  <span className="chip">🎂 {formatDiaMes(c.nascimento)}</span>
                </div>
              )}
              {c.obs && <div className="obs">{c.obs}</div>}
              {c.telefone && (
                <div className="mt8">
                  <BtnWpp telefone={c.telefone} texto={`WhatsApp · ${c.telefone}`} full />
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
