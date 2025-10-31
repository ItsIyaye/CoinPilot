// lib/hooks/useBudgetStats.ts
"use client";
import { useBudget } from "./useBudget";
import { Transaction } from "@/types/transaction";

export function useBudgetStats(transactions: Transaction[]) {
  const { budget } = useBudget();

  const income = transactions.reduce(
    (sum, t) => (t.type === "income" ? sum + t.amount : sum),
    0
  );
  const expenses = transactions.reduce(
    (sum, t) => (t.type === "expense" ? sum + t.amount : sum),
    0
  );

  const balance = income - expenses;
  const safeBudget = budget ?? 0;

  // prevent divide-by-zero and ensure percent always between 0-100
  const usedPercent =
    safeBudget > 0 ? Math.min(100, Math.round((expenses / safeBudget) * 100)) : 0;

  return {
    budget: safeBudget,
    income,
    expenses,
    balance,
    usedPercent,
  };
}
