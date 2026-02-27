import './index.scss';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import storage from 'local-storage';

export default function Home() {

  const [servicos, setServicos] = useState([]);
  const [idServico, setIdServico] = useState('');
  const [dataHorario, setDataHorario] = useState('');
  const [erro, setErro] = useState('');

  const navigate = useNavigate();

  useEffect(() => {

    const usuario = storage('usuario-logado');

    if (!usuario) {
      navigate('/login');
      return;
    }

    carregarServicos();

  }, []);

  async function carregarServicos() {
    try {

      const r = await axios.get('http://localhost:5000/servico');
      setServicos(r.data);

    } catch (err) {
      setErro('Erro ao carregar serviços');
    }
  }

  async function agendar() {

    setErro('');

    try {

      const usuario = storage('usuario-logado');

      if (!idServico)
        throw new Error('Selecione um serviço');

      if (!dataHorario)
        throw new Error('Selecione data e horário');

      await axios.post('http://localhost:5000/agendamento', {
        id_cliente: usuario.id_cliente,
        id_servico: idServico,
        data_agendamento: dataHorario
      });

      alert('Agendamento realizado com sucesso');

      setIdServico('');
      setDataHorario('');

    } catch (err) {

      const message =
        err.response?.data?.erro ||
        err.message ||
        'Erro ao agendar';

      setErro(message);
    }
  }

  return (
    <main>

      <h1>Agendamento</h1>

      <section>

        <select
          value={idServico}
          onChange={e => setIdServico(e.target.value)}
        >
          <option value="">Selecione um serviço</option>

          {servicos.map(item => (
            <option key={item.id_servico} value={item.id_servico}>
              {item.descricao} - R$ {item.preco}
            </option>
          ))}

        </select>

        <input
          type='datetime-local'
          value={dataHorario}
          onChange={e => setDataHorario(e.target.value)}
        />

      </section>

      <button onClick={agendar}>
        Agendar horário
      </button>

      {erro && <p className='erro'>{erro}</p>}

    </main>
  );
}