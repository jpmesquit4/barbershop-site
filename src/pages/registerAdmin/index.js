import './index.scss';


import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from 'local-storage'
import axios from 'axios';

export default function AdminRegister() {

  const [name, setName] = useState('');
  const [senha, setSenha] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
        if(storage('admin-logado')) {
            navigate('/admin/ConfigAgenda')
        } else {
          storage('admin-logado');
        }
  }, [])
  

  async function ClickRegister() {    
    try {

    let r = await axios.post('http://localhost:5000/admin', {
      nome: name,
      senha: senha
    });

    setTimeout(() => {
      navigate('/admin/login');
    }, 1000)

  } catch (err) {
    alert(err.response?.data?.erro || "Erro ao cadastrar");
  }
  }

  return (
    <main>


      <h1>Cadastro Admin</h1>

      <p>Nome:</p>
      <div className='section-input'>
        <input type="text" placeholder='João' value={name} onChange={e => setName(e.target.value)}/>
        <img src="/assets/images/nameIcon.svg" alt="" />
      </div>

      <p>Senha:</p>
      <div className='section-input'>
        <input type="password" placeholder='' value={senha} onChange={e => setSenha(e.target.value)}/>
        <img src="/assets/images/cadeado.png" alt="" />
      </div>

      <button onClick={ClickRegister}>cadastrar</button>

      <a href="/admin/login">Já tem uma conta? Faça login</a>
    </main>
  );
}

