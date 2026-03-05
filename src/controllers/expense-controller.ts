import { Request, Response } from "express";
import { CreateExpenseService } from "../services/expense-service";
import User from "../models/user";
import Expense from "../models/expense";

const getExpensesWithFullPopulate = async () => {
  return await Expense.find()
    .populate("paidBy")
    .populate("participants");
};

const calculateBalances = (expenses: any[]) => {
  const balances: any = {};

  for (const expense of expenses) {
    const amount = expense.amount;
    const participants = expense.participants;
    const paidBy = expense.paidBy._id.toString();

    const splitAmount = amount / participants.length;

    for (const participant of participants) {
      const participantId = participant._id.toString();

      if (participantId === paidBy) continue;

      if (!balances[participantId]) balances[participantId] = 0;
      if (!balances[paidBy]) balances[paidBy] = 0;

      balances[participantId] -= splitAmount;
      balances[paidBy] += splitAmount;
    }
  }

  return balances;
};

export const AddExpense = async (req: Request, res: Response) => {
  try {
    const expense = await CreateExpenseService(req.body);

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      data: expense,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const GetExpenses = async (req: Request, res: Response) => {
  try {
    const expenses = await Expense.find()
      .populate("paidBy", "name email")
      .populate("participants", "name email");

    res.status(200).json({
      success: true,
      data: expenses
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching expenses",
      error
    });
  }
};

export const CalculateBalances = async (req: Request, res: Response) => {
  try {
    const expenses = await getExpensesWithFullPopulate();
    const balances = calculateBalances(expenses);

    const result: any = {};

    for (const userId in balances) {
      const user = await User.findById(userId);

      result[user?.name || userId] = balances[userId];
    }

    res.status(200).json({
      success: true,
      balances: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error calculating balances",
      error
    });
  }
};

export const SimplifyDebts = async (req: Request, res: Response) => {
  try {
    const expenses = await getExpensesWithFullPopulate();
    const balances = calculateBalances(expenses);

    const debtors: any[] = [];
    const creditors: any[] = [];

    for (const userId in balances) {
      const amount = balances[userId];

      if (amount < 0) {
        debtors.push({ userId, amount: Math.abs(amount) });
      } else if (amount > 0) {
        creditors.push({ userId, amount });
      }
    }

    const settlements: any[] = [];

    while (debtors.length && creditors.length) {
      const debtor = debtors[0];
      const creditor = creditors[0];

      const payment = Math.min(debtor.amount, creditor.amount);

      const debtorUser = await User.findById(debtor.userId);
      const creditorUser = await User.findById(creditor.userId);

      settlements.push({
        from: debtorUser?.name,
        to: creditorUser?.name,
        amount: payment
      });

      debtor.amount -= payment;
      creditor.amount -= payment;

      if (debtor.amount === 0) debtors.shift();
      if (creditor.amount === 0) creditors.shift();
    }

    res.status(200).json({
      success: true,
      settlements
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error simplifying debts",
      error
    });
  }
};