import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000"; // your FastAPI backend

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
