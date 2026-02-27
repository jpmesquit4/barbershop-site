import './index.scss'


import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Agendamentos() {

  const [agendamentos, setAgendamentos] = useState([]);
  const [erro, setErro] = useState('');


   useEffect(() => {

    carregarAgendamentos();

  }, []);

  const navigate = useNavigate();

  async function carregarAgendamentos() {

    try {

      const r = await axios.get('http://localhost:5000/agendamento/dia');
      console.log(r.data);
      setAgendamentos(r.data);

    } catch (err) {
      setErro('Erro ao carregar agendamentos');
    }
  }

  return (
    <main className="agendamentos">

      <section className="links">
        <a href="/admin/configAgenda">Agenda</a>
        <a href="/admin/configHorarioPadrao">Horário Padrão</a>
        <a href="/admin/agendamentos">Agendamentos</a>
      </section>

  <h1>Agendamentos do dia</h1>

  {erro && <p className="erro">{erro}</p>}

  {agendamentos.length === 0 ? (
    <p className="vazio">Nenhum agendamento encontrado</p>
  ) : (
    <div className="lista-agendamentos">
  {agendamentos.map(item => (
    <div className="card-agendamento" key={item.id_agendamento}>

      <div className="campo">
        <span className="label">Nome</span>
        <span className="valor">{item.cliente}</span>
      </div>

      <div className="campo">
        <span className="label">Telefone</span>
        <a
          className="valor link"
          href={`https://wa.me/${item.telefone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.telefone}
        </a>
      </div>

      <div className="campo">
        <span className="label">Serviço</span>
        <span className="valor">{item.servico}</span>
      </div>

      <div className="campo">
        <span className="label">Horário</span>
        <span className="valor">{item.horario}</span>
      </div>

      <div className="campo">
        <span className="label">Valor</span>
        <span className="valor destaque">R$ {item.preco}</span>
      </div>

    </div>
  ))}
</div>
  )}
</main>
  );
}
