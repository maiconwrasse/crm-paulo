import { useMemo, useState } from "react";
import { aniversariosProximos, formatDiaMes } from "../helpers";
import { Card, Vazio, BtnWpp, SecTitle } from "./ui";

export default function Campanhas({ clientes }) {
  const [aba, setAba] = useState("aniversarios");
  const aniv = useMemo(() => aniversariosProximos(clientes), [clientes]);

  return (
    <div>
      <SecTitle>Campanhas</SecTitle>

      <div className="segbar">
        <button
          className={"seg" + (aba === "aniversarios" ? " seg-on" : "")}
          onClick={() => setAba("aniversarios")}
        >
          Aniversários
          {aniv.doMes.length > 0 && <span className="badge">{aniv.doMes.length}</span>}
        </button>
      </div>

      {aba === "aniversarios" && <Aniversarios aniv={aniv} />}
    </div>
  );
}

function Aniversarios({ aniv }) {
  if (aniv.todos.length === 0) {
    return (
      <Vazio texto="Cadastre clientes com data de nascimento para disparar a campanha de aniversário." />
    );
  }

  return (
    <div>
      {aniv.doMes.length > 0 && (
        <>
          <div className="grupo-titulo">Aniversariantes deste mês</div>
          <div className="cards mb20">
            {aniv.doMes.map((c) => (
              <CardAniv key={c.id} c={c} />
            ))}
          </div>
        </>
      )}

      <div className="grupo-titulo">Próximos aniversários</div>
      <div className="cards">
        {aniv.todos.map((c) => (
          <CardAniv key={c.id} c={c} />
        ))}
      </div>
    </div>
  );
}

function CardAniv({ c }) {
  const primeiroNome = (c.nome || "").split(" ")[0];
  return (
    <Card destaque={c.diasFalta <= 7}>
      <div className="card-top">
        <div>
          <div className="card-nome">🎂 {c.nome}</div>
          <div className="linha-sub">
            {formatDiaMes(c.nascimento)} · faz {c.idadeQueFaz} anos
          </div>
        </div>
        <div className="aniv-dias">
          <div className={"aniv-dias-num" + (c.diasFalta === 0 ? " hoje" : "")}>
            {c.diasFalta === 0 ? "Hoje!" : `${c.diasFalta} dias`}
          </div>
        </div>
      </div>
      {c.telefone && (
        <div className="mt8">
          <BtnWpp
            telefone={c.telefone}
            texto="Enviar parabéns"
            mensagem={`Olá ${primeiroNome}! Passando para desejar um feliz aniversário. 🎉`}
            full
          />
        </div>
      )}
    </Card>
  );
}
