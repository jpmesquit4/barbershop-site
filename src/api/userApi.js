import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000'
})

export async function userLogin(nome, telefone) {
    const r = await api.post('/user/login', {
          nome: nome,
          telefone: telefone
        });

    return r.data;  
}