import { createContext, useEffect, useState } from "react";
import { getExpenses, saveExpenses } from "../utils/storage";
import { syncExpense } from "../api/financeApi";

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(getExpenses());

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const addExpense = async (expense) => {
    const newExpense = { ...expense, id: Date.now() };
    setExpenses(prev => [...prev, newExpense]);

    try {
      await syncExpense(newExpense);
    } catch {
      console.warn("Backend sync failed (offline-safe)");
    }
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <FinanceContext.Provider value={{ expenses, addExpense, deleteExpense, totalSpent }}>
      {children}
    </FinanceContext.Provider>
  );
};