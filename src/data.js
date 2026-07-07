import { supabase } from "./supabaseClient";
import { CATALOGO_VW, ANO_ATUAL } from "./catalogo";

const semId = (obj) => {
  const { id, ...rest } = obj;
  return rest;
};

// Lê uma tabela e devolve os registros já achatados ({ id, ...dados })
export async function listar(tabela) {
  const { data, error } = await supabase
    .from(tabela)
    .select("id, dados")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data || []).map((r) => ({ id: r.id, ...r.dados }));
}

// Insere ou atualiza conforme houver id; devolve o registro salvo
export async function salvarRegistro(tabela, obj) {
  if (obj.id) {
    const { error } = await supabase
      .from(tabela)
      .update({ dados: semId(obj) })
      .eq("id", obj.id);
    if (error) throw error;
    return obj;
  }
  const { data, error } = await supabase
    .from(tabela)
    .insert({ dados: semId(obj) })
    .select("id, dados")
    .single();
  if (error) throw error;
  return { id: data.id, ...data.dados };
}

export async function removerRegistro(tabela, id) {
  const { error } = await supabase.from(tabela).delete().eq("id", id);
  if (error) throw error;
}

// Na primeira execução, pré-cadastra a linha Volkswagen se a tabela estiver vazia
export async function seedVeiculosSeVazio() {
  const { count, error } = await supabase
    .from("veiculos")
    .select("id", { count: "exact", head: true });
  if (error) throw error;
  if (count && count > 0) return false;

  const rows = CATALOGO_VW.map((v) => ({
    dados: {
      marca: "Volkswagen",
      modelo: v.modelo,
      categoria: v.categoria,
      ano: ANO_ATUAL,
      cor: "Branco Cristal",
      preco: "",
    },
  }));
  const { error: errIns } = await supabase.from("veiculos").insert(rows);
  if (errIns) throw errIns;
  return true;
}
