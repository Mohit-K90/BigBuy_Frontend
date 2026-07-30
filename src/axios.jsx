import axios from "axios";

console.log("BASE URL =", import.meta.env.VITE_API_URL);

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

console.log("AXIOS BASE =", API.defaults.baseURL);

export default API;