import './index.scss';

import storage from 'local-storage'
import { userLogin } from '../../api/userApi.js';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {

  const [name, setName] = useState('');
  const [telefone, setTelefone] = useState('');
  const [erro, setErro] = useState('');

  const navigate = useNavigate();

  async function loginClick() {
  setErro('');

    try {
      const telefoneLimpo = telefone.replace(/\D/g, '');

      const r = await userLogin(name, telefoneLimpo);
      
      storage('usuario-logado', r);
      navigate('/home');
  }
  catch (err) {
    const message = err.response?.data?.erro || "Erro ao fazer login";
    setErro(message);
  }
}

    function formatarTelefone(valor) {
  // Remove tudo que não for número
  valor = valor.replace(/\D/g, '');

  // Limita a 11 números
  valor = valor.slice(0, 11);

  // Aplica a máscara
  valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
  valor = valor.replace(/(\d{5})(\d)/, '$1-$2');

  return valor;
}
  
  return (
    <main>

      <h1>login</h1>

      <p>Nome:</p>
      <div className='section-input'>
        <input type="text" placeholder='João' value={name} onChange={e => setName(e.target.value)}/>
        <img src="/assets/images/nameIcon.svg" alt="" />
      </div>

      <p>Telefone:</p>
      <div className='section-input'>
        <input type="text" placeholder='(00) 00000-0000' value={telefone} onChange={e => setTelefone(formatarTelefone(e.target.value))}/>
        <img src="/assets/images/telephoneIcon.svg" alt="" />
      </div>
      
      <button onClick={loginClick}>entrar</button>

      <a href="/register">Ainda não tem uma conta? Faça seu cadastro</a>

      {erro && <h6>{erro}</h6>}
    </main>
  );
}