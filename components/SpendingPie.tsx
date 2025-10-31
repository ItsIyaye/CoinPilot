// components/SpendingPie.tsx
"use client";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Transaction } from "../types/transaction";

const COLORS = ["#4f46e5", "#16a34a", "#dc2626", "#f59e0b", "#0ea5e9", "#8b5cf6"];

export default function SpendingPie({ data }: { data: Transaction[] }) {
  // group by category (only expenses)
  const grouped = data
    .filter((t) => t.type === "expense")
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const chartData = Object.entries(grouped).map(([name, value]) => ({ name, value }));

  if (chartData.length === 0) return <p className="text-sm text-gray-700">No expenses to show.</p>;

  return (
    <div className="bg-white p-4 rounded-lg shadow w-full h-80">
      <h3 className="font-semibold mb-3">Spending by Category</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name" outerRadius="70%" label>
            {chartData.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
