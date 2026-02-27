import './index.scss';


import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from 'local-storage'
import axios from 'axios';

export default function Register() {

  const [name, setName] = useState('');
  const [telefone, setTelefone] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
        if(storage('usuario-logado')) {
            navigate('/home')
        } else {
          storage('usuario-logado');
        }
  }, [])
  

  async function ClickRegister() {    
    try {
    
      const telefoneLimpo = telefone.replace(/\D/g, '');

    let r = await axios.post('http://localhost:5000/user', {
      nome: name,
      telefone: telefoneLimpo
    });

    setTimeout(() => {
      navigate('/login');
    }, 1000)

  } catch (err) {
    alert(err.response?.data?.erro || "Erro ao cadastrar");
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

      <h1>cadastro</h1>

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
      
      <button onClick={ClickRegister}>cadastrar</button>

      <a href="/login">Já tem uma conta? Faça login</a>
    </main>
  );
}

