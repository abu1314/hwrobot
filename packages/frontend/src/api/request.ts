import axios from 'axios';

const request = axios.create({
  baseURL: '/', // 可配置 .env
  timeout: 10000,
});

request.interceptors.request.use(config => {
  // 可加 token
  return config;
});





export default request;
