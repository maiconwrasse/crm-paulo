import { pillClass, whatsappLink } from "../helpers";

export function SecTitle({ children }) {
  return <h2 className="sec-title">{children}</h2>;
}

export function BarraTopo({ titulo, acao, onAcao, children }) {
  return (
    <div className="barra">
      <h2 className="sec-title">{titulo}</h2>
      <div className="barra-acoes">
        {children}
        {acao && (
          <button className="btn btn-primary" onClick={onAcao}>
            {acao}
          </button>
        )}
      </div>
    </div>
  );
}

export function Kpi({ rotulo, valor, destaque, onClick }) {
  return (
    <div
      className={"kpi" + (destaque ? " kpi-destaque" : "") + (onClick ? " kpi-click" : "")}
      onClick={onClick}
    >
      <div className="kpi-valor">{valor}</div>
      <div className="kpi-rotulo">{rotulo}</div>
    </div>
  );
}

export function Card({ children, destaque }) {
  return <div className={"card" + (destaque ? " card-destaque" : "")}>{children}</div>;
}

export function CardHead({ children }) {
  return <div className="card-head">{children}</div>;
}

export function Vazio({ texto }) {
  return <div className="vazio">{texto}</div>;
}

export function Pill({ status }) {
  return <span className={"pill " + pillClass(status)}>{status}</span>;
}

export function AcoesMini({ onEditar, onExcluir }) {
  return (
    <div className="acoes-mini">
      <button className="mini" onClick={onEditar}>Editar</button>
      <button className="mini mini-del" onClick={onExcluir}>Excluir</button>
    </div>
  );
}

export function BtnWpp({ telefone, texto, mensagem, full }) {
  return (
    <a
      className={"wpp" + (full ? " wpp-full" : "")}
      href={whatsappLink(telefone, mensagem)}
      target="_blank"
      rel="noreferrer"
    >
      <span aria-hidden>💬</span>
      {texto}
    </a>
  );
}

export function Modal({ titulo, children, onFechar, onSalvar, podeSalvar, salvando }) {
  return (
    <div className="overlay" onClick={onFechar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="modal-titulo">{titulo}</h3>
          <button className="mini" onClick={onFechar}>✕</button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onFechar}>Cancelar</button>
          <button className="btn btn-primary" onClick={onSalvar} disabled={!podeSalvar || salvando}>
            {salvando ? "Salvando…" : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Campo({ label, children }) {
  return (
    <label className="campo">
      <span className="campo-label">{label}</span>
      {children}
    </label>
  );
}

export function Linha2({ children }) {
  return <div className="linha2">{children}</div>;
}
