import { useState, useMemo } from "react";
import { CORES_VW, CATEGORIAS, STATUS_VENDA, ANO_ATUAL } from "../catalogo";
import { Modal, Campo, Linha2 } from "./ui";

/* ---------------- Cliente (apenas o básico) ---------------- */
export function ModalCliente({ dados, onFechar, onSalvar }) {
  const [f, setF] = useState(
    dados || { nome: "", telefone: "", email: "", cidade: "", nascimento: "", obs: "" }
  );
  const [salvando, setSalvando] = useState(false);
  const set = (k, v) => setF((o) => ({ ...o, [k]: v }));

  async function confirmar() {
    if (!f.nome.trim()) return;
    setSalvando(true);
    try {
      await onSalvar(f);
    } catch (e) {
      setSalvando(false);
      alert("Erro ao salvar: " + e.message);
    }
  }

  return (
    <Modal
      titulo={dados ? "Editar cliente" : "Novo cliente"}
      onFechar={onFechar}
      onSalvar={confirmar}
      podeSalvar={!!f.nome.trim()}
      salvando={salvando}
    >
      <Campo label="Nome *">
        <input className="input" value={f.nome} onChange={(e) => set("nome", e.target.value)} autoFocus />
      </Campo>
      <Linha2>
        <Campo label="Telefone / WhatsApp">
          <input
            className="input"
            value={f.telefone}
            onChange={(e) => set("telefone", e.target.value)}
            placeholder="(55) 99999-9999"
          />
        </Campo>
        <Campo label="Cidade">
          <input className="input" value={f.cidade} onChange={(e) => set("cidade", e.target.value)} />
        </Campo>
      </Linha2>
      <Linha2>
        <Campo label="E-mail">
          <input className="input" value={f.email} onChange={(e) => set("email", e.target.value)} />
        </Campo>
        <Campo label="Nascimento">
          <input
            className="input"
            type="date"
            value={f.nascimento}
            onChange={(e) => set("nascimento", e.target.value)}
          />
        </Campo>
      </Linha2>
      <Campo label="Observações">
        <textarea className="input" rows={3} value={f.obs} onChange={(e) => set("obs", e.target.value)} />
      </Campo>
    </Modal>
  );
}

/* ---------------- Venda (com opção de adicionar veículo) ---------------- */
export function ModalVenda({ dados, clientes, veiculos, onFechar, onSalvar, onCriarVeiculo }) {
  const [f, setF] = useState(
    dados || {
      clienteId: "",
      modelo: "",
      ano: ANO_ATUAL,
      cor: "",
      valor: "",
      data: new Date().toISOString().slice(0, 10),
      status: "Negociação",
      obs: "",
    }
  );
  const [salvando, setSalvando] = useState(false);
  const [addCatalogo, setAddCatalogo] = useState(true);
  const [marca, setMarca] = useState("Volkswagen");
  const [categoria, setCategoria] = useState("SUV");

  const set = (k, v) => setF((o) => ({ ...o, [k]: v }));

  const modelosCatalogo = useMemo(
    () => Array.from(new Set(veiculos.map((v) => v.modelo))),
    [veiculos]
  );
  const modeloNovo =
    f.modelo.trim() !== "" && !modelosCatalogo.some((m) => m.toLowerCase() === f.modelo.trim().toLowerCase());

  async function confirmar() {
    if (!f.modelo.trim()) return;
    setSalvando(true);
    try {
      if (modeloNovo && addCatalogo && onCriarVeiculo) {
        await onCriarVeiculo({
          marca: marca.trim() || "Volkswagen",
          modelo: f.modelo.trim(),
          categoria,
          ano: f.ano,
          cor: f.cor || "Branco Cristal",
          preco: "",
        });
      }
      await onSalvar(f);
    } catch (e) {
      setSalvando(false);
      alert("Erro ao salvar: " + e.message);
    }
  }

  return (
    <Modal
      titulo={dados ? "Editar venda" : "Nova venda"}
      onFechar={onFechar}
      onSalvar={confirmar}
      podeSalvar={!!f.modelo.trim()}
      salvando={salvando}
    >
      <Campo label="Cliente">
        <select className="input" value={f.clienteId} onChange={(e) => set("clienteId", e.target.value)}>
          <option value="">— selecionar —</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </Campo>

      <Linha2>
        <Campo label="Modelo *">
          <input
            className="input"
            list="modelos-venda"
            value={f.modelo}
            onChange={(e) => set("modelo", e.target.value)}
            placeholder="escolha ou digite um novo"
            autoFocus
          />
          <datalist id="modelos-venda">
            {modelosCatalogo.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </Campo>
        <Campo label="Ano">
          <input className="input" type="number" value={f.ano} onChange={(e) => set("ano", e.target.value)} />
        </Campo>
      </Linha2>

      {/* Opção de adicionar o veículo ao catálogo quando o modelo é novo */}
      {modeloNovo && (
        <div className="add-veiculo">
          <label className="check">
            <input
              type="checkbox"
              checked={addCatalogo}
              onChange={(e) => setAddCatalogo(e.target.checked)}
            />
            <span>
              Adicionar <strong>{f.modelo.trim()}</strong> ao catálogo de veículos
            </span>
          </label>
          {addCatalogo && (
            <Linha2>
              <Campo label="Marca">
                <input className="input" value={marca} onChange={(e) => setMarca(e.target.value)} />
              </Campo>
              <Campo label="Categoria">
                <select className="input" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                  {CATEGORIAS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Campo>
            </Linha2>
          )}
        </div>
      )}

      <Linha2>
        <Campo label="Cor">
          <input className="input" list="cores-venda" value={f.cor} onChange={(e) => set("cor", e.target.value)} />
          <datalist id="cores-venda">
            {CORES_VW.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Campo>
        <Campo label="Valor (R$)">
          <input
            className="input"
            type="number"
            value={f.valor}
            onChange={(e) => set("valor", e.target.value)}
            placeholder="0,00"
          />
        </Campo>
      </Linha2>

      <Linha2>
        <Campo label="Data">
          <input className="input" type="date" value={f.data} onChange={(e) => set("data", e.target.value)} />
        </Campo>
        <Campo label="Status">
          <select className="input" value={f.status} onChange={(e) => set("status", e.target.value)}>
            {STATUS_VENDA.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Campo>
      </Linha2>

      <Campo label="Observações">
        <textarea className="input" rows={2} value={f.obs} onChange={(e) => set("obs", e.target.value)} />
      </Campo>
    </Modal>
  );
}

/* ---------------- Veículo ---------------- */
export function ModalVeiculo({ dados, onFechar, onSalvar }) {
  const [f, setF] = useState(
    dados || {
      marca: "Volkswagen",
      modelo: "",
      categoria: "SUV",
      ano: ANO_ATUAL,
      cor: "Branco Cristal",
      preco: "",
    }
  );
  const [salvando, setSalvando] = useState(false);
  const set = (k, v) => setF((o) => ({ ...o, [k]: v }));

  async function confirmar() {
    if (!f.modelo.trim()) return;
    setSalvando(true);
    try {
      await onSalvar(f);
    } catch (e) {
      setSalvando(false);
      alert("Erro ao salvar: " + e.message);
    }
  }

  return (
    <Modal
      titulo={dados ? "Editar veículo" : "Adicionar veículo"}
      onFechar={onFechar}
      onSalvar={confirmar}
      podeSalvar={!!f.modelo.trim()}
      salvando={salvando}
    >
      <Linha2>
        <Campo label="Marca">
          <input className="input" value={f.marca} onChange={(e) => set("marca", e.target.value)} />
        </Campo>
        <Campo label="Modelo *">
          <input className="input" value={f.modelo} onChange={(e) => set("modelo", e.target.value)} autoFocus />
        </Campo>
      </Linha2>
      <Linha2>
        <Campo label="Categoria">
          <select className="input" value={f.categoria} onChange={(e) => set("categoria", e.target.value)}>
            {CATEGORIAS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Campo>
        <Campo label="Ano">
          <input className="input" type="number" value={f.ano} onChange={(e) => set("ano", e.target.value)} />
        </Campo>
      </Linha2>
      <Linha2>
        <Campo label="Cor">
          <input className="input" list="cores-vei" value={f.cor} onChange={(e) => set("cor", e.target.value)} />
          <datalist id="cores-vei">
            {CORES_VW.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Campo>
        <Campo label="Preço (R$)">
          <input
            className="input"
            type="number"
            value={f.preco}
            onChange={(e) => set("preco", e.target.value)}
            placeholder="opcional"
          />
        </Campo>
      </Linha2>
    </Modal>
  );
}
