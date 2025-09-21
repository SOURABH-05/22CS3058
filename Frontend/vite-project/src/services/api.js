import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/shorturls",
});

export const shortenUrl = (data) => API.post("/", data);
export const getStats = (code) => API.get(`/stats/${code}`);
