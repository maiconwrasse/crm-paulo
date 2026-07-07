// Linha Volkswagen atualmente à venda no Brasil (pré-cadastrada)
export const CATALOGO_VW = [
  { modelo: "Polo", categoria: "Hatch" },
  { modelo: "Polo Track", categoria: "Hatch" },
  { modelo: "Virtus", categoria: "Sedan" },
  { modelo: "Nivus", categoria: "SUV" },
  { modelo: "T-Cross", categoria: "SUV" },
  { modelo: "Tera", categoria: "SUV" },
  { modelo: "Taos", categoria: "SUV" },
  { modelo: "Tiguan", categoria: "SUV" },
  { modelo: "Jetta GLI", categoria: "Sedan" },
  { modelo: "Golf GTI", categoria: "Esportivo" },
  { modelo: "Saveiro", categoria: "Picape" },
  { modelo: "Amarok", categoria: "Picape" },
  { modelo: "ID.4", categoria: "SUV Elétrico" },
  { modelo: "ID. Buzz", categoria: "Elétrico" },
];

export const CORES_VW = [
  "Branco Cristal", "Branco Puro", "Prata Sirius", "Cinza Platinum",
  "Cinza Moonstone", "Preto Ninja", "Preto Mythos", "Vermelho Sunset",
  "Vermelho Kings", "Azul Biscay", "Azul Norway", "Verde Oliver",
];

export const CATEGORIAS = [
  "Hatch", "Sedan", "SUV", "Picape", "Esportivo", "SUV Elétrico", "Elétrico", "Outro",
];

export const STATUS_VENDA = ["Negociação", "Proposta", "Fechada", "Entregue", "Perdida"];

export const ANO_ATUAL = new Date().getFullYear();
