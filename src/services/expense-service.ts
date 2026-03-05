import Expense from "../models/expense";
import { CalculateEqualSplit } from "../utils/split";

export const CreateExpenseService = async (data: any) => {
    const { amount, paidBy, participants, splitType } = data;
    let balances = [];

    if (splitType === "equal") {
        balances = CalculateEqualSplit(amount, paidBy, participants);
    }
    const expense = await Expense.create({...data, balances});

    return expense;
};