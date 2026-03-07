# Smart Expense Splitter Backend

A backend system that allows users to add shared expenses and automatically calculates **who owes whom**.
Inspired by apps like Splitwise, this project demonstrates **backend architecture, financial logic, and algorithmic problem-solving**.

---

## 🚀 Features

* Add and manage shared expenses
* Split expenses among multiple participants
* Calculate user balances
* Debt simplification algorithm (minimizes number of transactions)
* MongoDB database integration
* RESTful API architecture

---

## 🛠 Tech Stack

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose

---

## 📂 Project Structure

```
src/
│
├── controllers      # API controllers
├── models           # MongoDB schemas
├── routes           # API routes
├── services         # Business logic
├── utils            # Utility functions
│
└── app.ts           # Application entry point
```

---

## 📡 API Endpoints

### Add Expense

POST `/api/expenses`

Example body:

```json
{
  "description": "Dinner",
  "amount": 60,
  "paidBy": "USER_ID",
  "participants": ["USER_ID1", "USER_ID2"],
  "splitType": "equal"
}
```

---

### Get All Expenses

GET `/api/expenses`

Returns all recorded expenses.

---

### Get Balances

GET `/api/expenses/balances`

Example response:

```json
{
  "Neeraj": 180,
  "Rahul": -180
}
```

---

### Debt Simplification

GET `/api/expenses/settlements`

Example response:

```json
[
  {
    "from": "Rahul",
    "to": "Neeraj",
    "amount": 180
  }
]
```

---

## 🧠 Algorithm Highlights

The backend implements a **debt simplification algorithm** that:

1. Calculates each user's balance
2. Separates debtors and creditors
3. Minimizes the number of transactions required to settle debts

This demonstrates **real-world financial logic and algorithmic thinking**.

---

## 🔧 Setup & Installation

Clone the repository:

```
git clone https://github.com/YOUR_USERNAME/smart-expense-splitter.git
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

---

## 🌱 Future Improvements

* Group expense support
* Percentage-based splits
* JWT authentication
* Expense categories
* Frontend dashboard
* Docker support

---

## 📌 Author

Neeraj

Backend Developer | Node.js | TypeScript | MongoDB
