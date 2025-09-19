import axios from 'axios';


const api = axios.create({
  baseURL: 'http://10.0.2.2:4000', // emulador Android acessando backend local
  // baseURL: 'http://192.168.0.10:4000'192.168.0.75, // se rodar em celular físico (coloque seu IP)
});

export default api;
