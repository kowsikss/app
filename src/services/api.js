import axios from "axios";

const API = axios.create({
  baseURL: "http://10.167.236.109:5000/api",
});

export default API;