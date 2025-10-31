// components/ExpensePie.tsx
"use client";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Transaction } from "../types/transaction";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpensePie({ transactions }: { transactions: Transaction[] }) {
  const totals = transactions
    .filter(t => t.type === "expense")
    .reduce<Record<string, number>>((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});

  const labels = Object.keys(totals);
  const data = { labels, datasets: [{ data: labels.map(l => totals[l]) }] };

  if (labels.length === 0) return <div className="bg-white p-4 rounded-lg shadow text-sm text-gray-700">No expense data</div>;

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-3">Spending by category</h3>
      <Pie data={data} />
    </div>
  );
}
