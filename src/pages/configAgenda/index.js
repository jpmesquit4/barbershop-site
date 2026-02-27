import { useEffect, useState } from "react";
import axios from "axios";

import "./index.scss";

export default function Bloqueios() {

  const [inicio, setInicio] = useState("");
  const [fim, setFim] = useState("");
  const [motivo, setMotivo] = useState("");
  const [lista, setLista] = useState([]);

  async function carregar() {
    let resp = await axios.get("http://localhost:5000/admin/bloqueio");
    setLista(resp.data);
  }

  async function salvar() {
    await axios.post("http://localhost:5000/admin/bloqueio", {
      data_inicio: inicio,
      data_fim: fim,
      motivo: motivo
    });

    alert("Bloqueio criado!");
    carregar();
  }

  async function remover(id) {
    await axios.delete(`http://localhost:5000/admin/bloqueio/${id}`);
    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <main>

      <section className="links">
        <a href="/admin/configAgenda">Agenda</a>
        <a href="/admin/configHorarioPadrao">Horário Padrão</a>
        <a href="/admin/agendamentos">Agendamentos</a>
      </section>

      <h1>Bloqueios da Agenda</h1>

      <input type="datetime-local"
        value={inicio}
        onChange={e => setInicio(e.target.value)} />

      <input type="datetime-local"
        value={fim}
        onChange={e => setFim(e.target.value)} />

      <input type="text"
        placeholder="Motivo"
        value={motivo}
        onChange={e => setMotivo(e.target.value)} />

      <button onClick={salvar}>Bloquear</button>

      <h2>Bloqueios cadastrados</h2>

      {lista.map(item => (
        <div key={item.id_bloqueio}>
          {new Date(item.data_inicio).toLocaleString()}
          {" - "}
          {new Date(item.data_fim).toLocaleString()}
          {item.motivo && ` (${item.motivo})`}
          <button onClick={() => remover(item.id_bloqueio)}>
            Remover
          </button>
        </div>
      ))}

    </main>
  );
}