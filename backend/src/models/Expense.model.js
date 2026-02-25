import mongoose from "mongoose";

const ExpenseSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  type: { type: String, required: true },
  note: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Expense", ExpenseSchema);
