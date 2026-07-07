import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (!email.trim() || !senha) return;
    setErro("");
    setCarregando(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    });
    if (error) setErro("E-mail ou senha inválidos.");
    setCarregando(false);
  }

  const onKey = (e) => {
    if (e.key === "Enter") entrar();
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-brand">
          <span className="logo">VW</span>
          <div>
            <div className="brand-title">CRM Vendas</div>
            <div className="brand-sub-dark">Paulinho Poncio</div>
          </div>
        </div>

        <label className="campo">
          <span className="campo-label">E-mail</span>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={onKey}
            autoFocus
            placeholder="voce@email.com"
          />
        </label>
        <label className="campo">
          <span className="campo-label">Senha</span>
          <input
            className="input"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            onKeyDown={onKey}
            placeholder="••••••••"
          />
        </label>

        {erro && <div className="login-erro">{erro}</div>}

        <button
          className="btn btn-primary login-btn"
          onClick={entrar}
          disabled={carregando || !email.trim() || !senha}
        >
          {carregando ? "Entrando…" : "Entrar"}
        </button>
      </div>
    </div>
  );
}
