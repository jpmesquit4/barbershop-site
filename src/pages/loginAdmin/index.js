import './index.scss';

import storage from 'local-storage'
import { adminLogin } from '../../api/adminApi.js';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {

  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const navigate = useNavigate();

  async function loginClick() {
    setErro('');

    try {
      const r = await adminLogin(nome, senha);
      
      storage('admin-logado', r);

      navigate('/admin/configHorarioPadrao');
    }
    catch (err) {
      const message = err.response?.data?.erro || "Erro ao fazer login";
      setErro(message);
    }
  }

  return (
    <main>

      <h1>Login Admin</h1>

      <p>Nome:</p>
      <div className='section-input'>
        <input 
          type="text" 
          placeholder='Administrador'
          value={nome} 
          onChange={e => setNome(e.target.value)}
        />
        <img src="/assets/images/nameIcon.svg" alt="" />
      </div>

      <p>Senha:</p>
      <div className='section-input'>
        <input 
          type="password" 
          value={senha} 
          onChange={e => setSenha(e.target.value)}
        />
        <img src="/assets/images/cadeado.png" alt="" />
      </div>
      
      <button onClick={loginClick}>Entrar</button>

      <a href="/admin/register">Ainda não tem uma conta? Faça seu cadastro</a>

      {erro && <h6 className='erro'>{erro}</h6>}
    </main>
  );
}