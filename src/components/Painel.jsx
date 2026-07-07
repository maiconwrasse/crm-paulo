import { useMemo } from "react";
import { brl } from "../helpers";
import { Card, CardHead, Kpi, Pill, Vazio, SecTitle } from "./ui";

export default function Painel({ clientes, vendas, nomeCliente, irPara }) {
  const m = useMemo(() => {
    const agora = new Date();
    const mes = agora.getMonth();
    const ano = agora.getFullYear();
    const noMes = vendas.filter((v) => {
      if (!v.data) return false;
      const d = new Date(v.data + "T00:00:00");
      return d.getMonth() === mes && d.getFullYear() === ano;
    });
    const fechadasMes = noMes.filter(
      (v) => v.status === "Fechada" || v.status === "Entregue"
    );
    const receitaMes = fechadasMes.reduce((s, v) => s + (Number(v.valor) || 0), 0);
    const emAberto = vendas.filter((v) => ["Negociação", "Proposta"].includes(v.status));
    return {
      totalClientes: clientes.length,
      vendasMes: noMes.length,
      receitaMes,
      emAberto: emAberto.length,
    };
  }, [clientes, vendas]);

  const recentes = useMemo(
    () =>
      [...vendas]
        .sort((a, b) => (b.data || "").localeCompare(a.data || ""))
        .slice(0, 8),
    [vendas]
  );

  return (
    <div>
      <SecTitle>Painel</SecTitle>

      <div className="kpis">
        <Kpi rotulo="Clientes" valor={m.totalClientes} onClick={() => irPara("clientes")} />
        <Kpi rotulo="Vendas no mês" valor={m.vendasMes} onClick={() => irPara("vendas")} />
        <Kpi rotulo="Receita do mês" valor={brl(m.receitaMes)} destaque />
        <Kpi rotulo="Em negociação" valor={m.emAberto} onClick={() => irPara("vendas")} />
      </div>

      <Card>
        <CardHead>Vendas recentes</CardHead>
        {recentes.length === 0 ? (
          <Vazio texto="Nenhuma venda registrada ainda." />
        ) : (
          <div>
            {recentes.map((v) => (
              <div key={v.id} className="linha">
                <div>
                  <div className="linha-titulo">
                    {v.modelo || "—"} {v.ano}
                  </div>
                  <div className="linha-sub">
                    {nomeCliente(v.clienteId)}
                    {v.cor ? " · " + v.cor : ""}
                  </div>
                </div>
                <div className="linha-dir">
                  <div className="linha-valor">{brl(v.valor)}</div>
                  <Pill status={v.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
