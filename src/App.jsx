import { useEffect, useState, useCallback } from "react";
import { supabase } from "./supabaseClient";
import {
  listar,
  salvarRegistro,
  removerRegistro,
  seedVeiculosSeVazio,
} from "./data";

import Login from "./components/Login";
import Painel from "./components/Painel";
import Clientes from "./components/Clientes";
import Vendas from "./components/Vendas";
import Veiculos from "./components/Veiculos";
import Campanhas from "./components/Campanhas";
import { ModalCliente, ModalVenda, ModalVeiculo } from "./components/modals";
import { aniversariosProximos } from "./helpers";

const ABAS = [
  ["painel", "Painel"],
  ["clientes", "Clientes"],
  ["vendas", "Vendas"],
  ["veiculos", "Veículos"],
  ["campanhas", "Campanhas"],
];

export default function App() {
  const [sessao, setSessao] = useState(undefined); // undefined = checando
  const [aba, setAba] = useState("painel");
  const [carregando, setCarregando] = useState(true);

  const [clientes, setClientes] = useState([]);
  const [vendas, setVendas] = useState([]);
  const [veiculos, setVeiculos] = useState([]);
  const [modal, setModal] = useState(null);

  // Sessão
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSessao(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSessao(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  // Carregar dados após login
  const carregarTudo = useCallback(async () => {
    setCarregando(true);
    try {
      await seedVeiculosSeVazio();
      const [cli, ven, vei] = await Promise.all([
        listar("clientes"),
        listar("vendas"),
        listar("veiculos"),
      ]);
      setClientes(cli);
      setVendas(ven);
      setVeiculos(vei);
    } catch (e) {
      console.error(e);
      alert("Erro ao carregar dados: " + e.message);
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    if (sessao) carregarTudo();
  }, [sessao, carregarTudo]);

  const nomeCliente = (id) => clientes.find((c) => c.id === id)?.nome || "—";
  const aniv = aniversariosProximos(clientes);

  /* ---------- handlers CRUD ---------- */
  const salvarCliente = async (c) => {
    const salvo = await salvarRegistro("clientes", c);
    setClientes((l) => (c.id ? l.map((x) => (x.id === c.id ? salvo : x)) : [...l, salvo]));
    setModal(null);
  };
  const excluirCliente = async (id) => {
    await removerRegistro("clientes", id);
    setClientes((l) => l.filter((x) => x.id !== id));
  };

  const salvarVenda = async (v) => {
    const salvo = await salvarRegistro("vendas", v);
    setVendas((l) => (v.id ? l.map((x) => (x.id === v.id ? salvo : x)) : [...l, salvo]));
    setModal(null);
  };
  const excluirVenda = async (id) => {
    await removerRegistro("vendas", id);
    setVendas((l) => l.filter((x) => x.id !== id));
  };

  const salvarVeiculo = async (v) => {
    const salvo = await salvarRegistro("veiculos", v);
    setVeiculos((l) => (v.id ? l.map((x) => (x.id === v.id ? salvo : x)) : [...l, salvo]));
    setModal(null);
  };
  const criarVeiculoRapido = async (v) => {
    const salvo = await salvarRegistro("veiculos", v);
    setVeiculos((l) => [...l, salvo]);
  };
  const excluirVeiculo = async (id) => {
    await removerRegistro("veiculos", id);
    setVeiculos((l) => l.filter((x) => x.id !== id));
  };

  /* ---------- render ---------- */
  if (sessao === undefined) {
    return (
      <div className="tela-central">
        <div className="loading-txt">Carregando…</div>
      </div>
    );
  }
  if (!sessao) return <Login />;

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="logo">VW</span>
          <div>
            <div className="brand-title">CRM Vendas</div>
            <div className="brand-sub">Paulinho Poncio</div>
          </div>
        </div>
        <button className="btn-sair" onClick={() => supabase.auth.signOut()}>
          Sair
        </button>
      </header>

      <nav className="nav">
        {ABAS.map(([k, label]) => (
          <button
            key={k}
            className={"navbtn" + (aba === k ? " navbtn-on" : "")}
            onClick={() => setAba(k)}
          >
            {label}
            {k === "campanhas" && aniv.doMes.length > 0 && (
              <span className="badge">{aniv.doMes.length}</span>
            )}
          </button>
        ))}
      </nav>

      <main className="main">
        {carregando ? (
          <div className="loading-txt">Carregando dados…</div>
        ) : (
          <>
            {aba === "painel" && (
              <Painel
                clientes={clientes}
                vendas={vendas}
                nomeCliente={nomeCliente}
                irPara={setAba}
              />
            )}
            {aba === "clientes" && (
              <Clientes
                clientes={clientes}
                onNovo={() => setModal({ tipo: "cliente", dados: null })}
                onEditar={(c) => setModal({ tipo: "cliente", dados: c })}
                onExcluir={excluirCliente}
              />
            )}
            {aba === "vendas" && (
              <Vendas
                vendas={vendas}
                nomeCliente={nomeCliente}
                onNovo={() => setModal({ tipo: "venda", dados: null })}
                onEditar={(v) => setModal({ tipo: "venda", dados: v })}
                onExcluir={excluirVenda}
              />
            )}
            {aba === "veiculos" && (
              <Veiculos
                veiculos={veiculos}
                onNovo={() => setModal({ tipo: "veiculo", dados: null })}
                onEditar={(v) => setModal({ tipo: "veiculo", dados: v })}
                onExcluir={excluirVeiculo}
              />
            )}
            {aba === "campanhas" && <Campanhas clientes={clientes} />}
          </>
        )}
      </main>

      {modal?.tipo === "cliente" && (
        <ModalCliente dados={modal.dados} onFechar={() => setModal(null)} onSalvar={salvarCliente} />
      )}
      {modal?.tipo === "venda" && (
        <ModalVenda
          dados={modal.dados}
          clientes={clientes}
          veiculos={veiculos}
          onFechar={() => setModal(null)}
          onSalvar={salvarVenda}
          onCriarVeiculo={criarVeiculoRapido}
        />
      )}
      {modal?.tipo === "veiculo" && (
        <ModalVeiculo dados={modal.dados} onFechar={() => setModal(null)} onSalvar={salvarVeiculo} />
      )}
    </div>
  );
}
