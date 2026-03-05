import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    paidBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    splitType: {
      type: String,
      enum: ["equal", "percentage"],
      default: "equal"
    },
    balances: [
      {
        from: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User"
        },
        to: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User"
        },
        amount: Number
      }
    ]
  },
  { timestamps: true }
);

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;