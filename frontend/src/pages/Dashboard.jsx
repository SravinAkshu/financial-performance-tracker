import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseChart from "../components/ExpenseChart";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const { totalSpent, expenses, deleteExpense } = useContext(FinanceContext);
  const [sortBy, setSortBy] = useState("date");

  const sortedExpenses = [...expenses].sort((a, b) => {
    if (sortBy === "date") return new Date(b.date) - new Date(a.date);
    if (sortBy === "amount") return b.amount - a.amount;
    return 0;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      deleteExpense(id);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="header">
        <h1>💰 Budget Tracker</h1>
        <div className="summary-card">
          <h2>Total Spent</h2>
          <p className="total-amount">₹{totalSpent.toFixed(2)}</p>
        </div>
      </div>

      <div className="content">
        <div className="form-section">
          <h3>Add New Expense</h3>
          <ExpenseForm />
        </div>

        <div className="right-section">
          <div className="table-section">
            <div className="table-header">
              <h3>Recent Expenses</h3>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                <option value="date">Sort by Date</option>
                <option value="amount">Sort by Amount</option>
              </select>
            </div>

            {expenses.length === 0 ? (
              <div className="empty-state">
                <p>No expenses yet. Add one to get started! 📝</p>
              </div>
            ) : (
              <table className="expenses-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Notes</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedExpenses.slice(0, 8).map((e) => (
                    <tr key={e.id} className="expense-row">
                      <td>{new Date(e.date).toLocaleDateString()}</td>
                      <td><span className="category-badge">{e.category}</span></td>
                      <td>{e.type}</td>
                      <td className="amount">₹{e.amount.toFixed(2)}</td>
                      <td className="notes">{e.note || "-"}</td>
                      <td>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(e.id)}
                          title="Delete expense"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <ExpenseChart expenses={expenses} />
        </div>
      </div>
    </div>
  );
}