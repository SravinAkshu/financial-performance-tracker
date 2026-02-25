import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "../styles/ExpenseForm.css";

export default function ExpenseForm() {
  const { addExpense } = useContext(FinanceContext);
  const [form, setForm] = useState({
    amount: "",
    category: "Food",
    type: "Variable",
    note: ""
  });
  const [error, setError] = useState("");

  const categories = ["Food", "Transport", "Entertainment", "Shopping", "Bills", "Utilities", "Healthcare", "Education", "Other"];
  const types = ["Fixed", "Variable", "Discretionary"];

  const submit = (e) => {
    e.preventDefault();
    if (!form.amount || form.amount <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    addExpense({ ...form, amount: Number(form.amount), date: new Date() });
    setForm({ amount: "", category: "Food", type: "Variable", note: "" });
    setError("");
  };

  return (
    <form onSubmit={submit} className="expense-form">
      <div className="form-row">
        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="0.00"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            className="form-input"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label>Type</label>
          <select 
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
            className="form-select"
          >
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Category</label>
          <select 
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            className="form-select"
          >
            {categories.map(cat => <option key={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Description/Notes</label>
        <input
          type="text"
          placeholder="Add a note..."
          value={form.note}
          onChange={e => setForm({ ...form, note: e.target.value })}
          className="form-input"
        />
      </div>

      {error && <p className="error-message">{error}</p>}
      <button type="submit" className="submit-btn">+ Add Row</button>
    </form>
  );
}