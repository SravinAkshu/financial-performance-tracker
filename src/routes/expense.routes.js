import express from "express";
import { addExpense, getExpenses } from "../controllers/expense.controller.js";

const router = express.Router();

router.post("/", addExpense);
router.get("/", getExpenses);

export default router;
