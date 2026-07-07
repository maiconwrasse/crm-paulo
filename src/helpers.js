export const brl = (v) =>
  (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const soNum = (s) => (s || "").replace(/\D/g, "");

export function whatsappLink(telefone, mensagem) {
  const num = soNum(telefone);
  const full = num.length <= 11 ? "55" + num : num;
  const q = mensagem ? "?text=" + encodeURIComponent(mensagem) : "";
  return `https://wa.me/${full}${q}`;
}

export function formatDataBR(iso) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
export function formatDiaMes(iso) {
  if (!iso) return "";
  const [, m, d] = iso.split("-");
  return `${d} ${MESES[Number(m) - 1]}`;
}

export const pillClass = (s) =>
  ({
    "Negociação": "pill-neg",
    "Proposta": "pill-prop",
    "Fechada": "pill-fech",
    "Entregue": "pill-entr",
    "Perdida": "pill-perd",
  }[s] || "pill-neg");

// Calcula próximos aniversários a partir da lista de clientes
export function aniversariosProximos(clientes) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const comData = clientes.filter((c) => c.nascimento);
  const calc = comData
    .map((c) => {
      const [ano, mes, dia] = c.nascimento.split("-").map(Number);
      let prox = new Date(hoje.getFullYear(), mes - 1, dia);
      if (prox < hoje) prox = new Date(hoje.getFullYear() + 1, mes - 1, dia);
      const diasFalta = Math.round((prox - hoje) / 86400000);
      const idadeQueFaz = prox.getFullYear() - ano;
      return { ...c, diasFalta, idadeQueFaz, mesNasc: mes - 1 };
    })
    .sort((a, b) => a.diasFalta - b.diasFalta);
  const doMes = calc.filter((c) => c.mesNasc === hoje.getMonth());
  return { todos: calc, doMes };
}
