import React, { useState } from "react";

const logins = {
  "107-146-719-08": "1-2-3-4",
  "118-610-464-30": "1-2-3-4"
};

export default function App() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [logado, setLogado] = useState(false);

  function login() {
    if (logins[cpf] === senha) setLogado(true);
    else alert("CPF ou senha incorretos");
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      {!logado ? (
        <>
          <h1>Portal do Aluno</h1>
          <input placeholder="CPF" value={cpf} onChange={e=>setCpf(e.target.value)} /><br/>
          <input placeholder="Senha" type="password" value={senha} onChange={e=>setSenha(e.target.value)} /><br/>
          <button onClick={login}>Entrar</button>
        </>
      ):(
        <>
          <h1>Bem-vindo!</h1>
          <p>Acesso liberado.</p>
        </>
      )}
    </div>
  );
}