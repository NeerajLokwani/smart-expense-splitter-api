import express from "express";
import { AddExpense, CalculateBalances, GetExpenses, SimplifyDebts } from "../controllers/expense-controller";

const router = express.Router();

router.post("/", AddExpense);
router.get("/", GetExpenses);
router.get("/balances", CalculateBalances);
router.get("/settlements", SimplifyDebts);

export default router;