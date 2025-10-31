// components/BudgetSummary.tsx
"use client";
import { useBudgetStats } from "@/lib/hooks/useBudgetStats";
import { Transaction } from "@/types/transaction";

export default function BudgetSummary({ transactions }: { transactions: Transaction[] }) {
  const { budget, income, expenses, balance, usedPercent } = useBudgetStats(transactions);

  return (
    <div className="bg-white p-4 rounded-lg shadow space-y-3">
      <div className="text-sm text-gray-700">Income</div>
      <div className="text-2xl font-bold text-gray-700">${income.toFixed(2)}</div>

      <div className="text-sm text-gray-700">Expenses</div>
      <div className="text-2xl font-bold text-red-600">${expenses.toFixed(2)}</div>

      <div className="text-sm text-gray-700">Balance</div>
      <div className={`text-xl font-semibold ${balance < 0 ? "text-red-600" : "text-green-600"}`}>
        ${balance.toFixed(2)}
      </div>

      {budget > 0 && (
        <div>
          <div className="text-sm text-gray-700">Monthly budget: ${budget}</div>
          <div className="w-full bg-gray-200 h-3 rounded overflow-hidden mt-2">
            <div
              style={{ width: `${usedPercent}%` }}
              className={`h-3 ${
                usedPercent > 100 ? "bg-red-500" : "bg-green-500"
              } transition-all`}
            />
          </div>
          <div className="text-xs text-gray-700 mt-1">{usedPercent}% used</div>
        </div>
      )}
    </div>
  );
}
