
// components/Dashboard.tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTransactions } from "@/lib/hooks/useTransactions";
import { useBudget } from "@/lib/hooks/useBudget";
import { useSettings } from "@/lib/hooks/useSettings";
import BudgetProgress from "./BudgetProgress";
import BudgetSummary from "./BudgetSummary";
import BudgetModal from "./BudgetModal";
// import ExpensePie from "./ExpensePie";
// import MonthlySummaryCard from "./MonthlySummaryCard";
import SpendingOverTime from "./SpendingOverTime";
import SpendingPie from "./SpendingPie";
import TransactionForm from "./TransactionForm";
import TransactionsList from "./TransactionsList";
import ResetBudgetButton from "./ResetBudgetButton";
import ChangeBudgetButton from "./ChangeBudgetButton";

// 🎯 New Components
import ForecastCard from "./ForecastCard";
// import AchievementBadges from "./AchievementBadges";

export default function Dashboard() {
  const { transactions, addTransaction, deleteTransaction } = useTransactions();
  const { budget: monthlyBudget } = useBudget();
  const { settings, isReady } = useSettings();

  const [totalExpenses, setTotalExpenses] = useState(0);

  useEffect(() => {
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    setTotalExpenses(expenses);
  }, [transactions]);

  if (!isReady) return <div className="p-6 text-gray-500">Loading…</div>;

  const safeBudget = monthlyBudget ?? 0;

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <BudgetModal />
        <BudgetSummary transactions={transactions} />

        <BudgetProgress
          spent={totalExpenses}
          limit={safeBudget}
          currency={settings.currency}
        />

        {/* 🎯 NEW SECTIONS */}
        <ForecastCard spent={totalExpenses} budget={safeBudget} />
        {/* <MonthlySummaryCard transactions={transactions} /> */}
        {/* <AchievementBadges spent={totalExpenses} budget={safeBudget} /> */}
        
        <div className="w-full flex mt-3 justify-between">
          <ChangeBudgetButton />
        <ResetBudgetButton />
        <Link href="/achievements"
        className="text-green-500 bg-green-700 p-2 rounded-sm"
        >
        View Achievements
        </Link>
        </div>
        
        {/* <ExpensePie transactions={transactions} /> */}
        <SpendingPie data={transactions} />
        <SpendingOverTime transactions={transactions} />
      </div>

      <div className="space-y-6">
        <TransactionForm onSave={addTransaction} />
        <TransactionsList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </div>
    </div>
  );
}
