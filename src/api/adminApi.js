import axios from 'axios';

export async function adminLogin(nome, senha) {
  const response = await axios.post('http://localhost:5000/admin/login', {
    nome,
    senha
  });

  return response.data;
}