// components/MonthlySummaryCard.tsx
"use client";
import { useEffect, useState } from "react";
import { Transaction } from "@/types/transaction";

interface Props {
  transactions: Transaction[];
}

export default function MonthlySummaryCard({ transactions }: Props) {
  const [summary, setSummary] = useState({
    income: 0,
    expenses: 0,
    balance: 0,
  });

  useEffect(() => {
    // Filter transactions for the current month
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const thisMonthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const income = thisMonthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = thisMonthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;

    setSummary({ income, expenses, balance });
  }, [transactions]);

  const monthName = new Date().toLocaleString("default", { month: "long", year: "numeric" });

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-3">
      <h2 className="text-lg font-semibold text-gray-800">
        {monthName} Summary
      </h2>
      <div className="text-sm text-gray-600">Total Income</div>
      <div className="text-2xl font-bold text-green-600">
        ${summary.income.toFixed(2)}
      </div>

      <div className="text-sm text-gray-600 mt-2">Total Expenses</div>
      <div className="text-2xl font-bold text-red-600">
        ${summary.expenses.toFixed(2)}
      </div>

      <div className="text-sm text-gray-600 mt-2">Balance</div>
      <div
        className={`text-2xl font-bold ${
          summary.balance >= 0 ? "text-green-700" : "text-red-700"
        }`}
      >
        ${summary.balance.toFixed(2)}
      </div>
    </div>
  );
}
