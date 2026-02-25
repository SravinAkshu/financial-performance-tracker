import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export const syncExpense = (expense) =>
  api.post("/expenses", expense);

export const getExpensesFromApi = () =>
  api.get("/expenses");