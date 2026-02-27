import { useEffect, useState } from "react";
import axios from "axios";
import './index.scss';

export default function ConfigAgenda() {

  const [horaInicio, setHoraInicio] = useState("");
  const [horaFim, setHoraFim] = useState("");
  const [trabalhaDomingo, setTrabalhaDomingo] = useState(false);

  async function carregar() {
    let resp = await axios.get("http://localhost:5000/admin/config-agenda");

    setHoraInicio(resp.data.hora_inicio.slice(0,5));
    setHoraFim(resp.data.hora_fim.slice(0,5));
    setTrabalhaDomingo(resp.data.trabalha_domingo);
  }

  async function salvar() {
    await axios.put("http://localhost:5000/admin/config-agenda", {
      hora_inicio: horaInicio,
      hora_fim: horaFim,
      trabalha_domingo: trabalhaDomingo
    });

    alert("Configuração salva!");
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

      <h1>Configuração da Agenda</h1>

      <input type="time" value={horaInicio}
        onChange={e => setHoraInicio(e.target.value)} />

      <input type="time" value={horaFim}
        onChange={e => setHoraFim(e.target.value)} />

      <label>
        Trabalha domingo?
        <input type="checkbox"
          checked={trabalhaDomingo}
          onChange={e => setTrabalhaDomingo(e.target.checked)} />
      </label>

      <button onClick={salvar}>Salvar</button>
    </main>
  );
}