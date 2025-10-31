"use client";
import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

type Transaction = {
  amount: number;
  date: string;
  type: "expense" | "income";
};

type Props = {
  transactions: Transaction[];
};

export default function SpendingChart({ transactions }: Props) {
  const [viewMode, setViewMode] = useState<"daily" | "weekly" | "monthly">("daily");

  // 🧮 Group transactions dynamically based on the current view mode
  const data = useMemo(() => {
    const grouped: Record<
      string,
      { expense: number; income: number; date: string }
    > = {};

    transactions.forEach((t) => {
      const dateObj = new Date(t.date);
      let key = "";

      if (viewMode === "daily") {
        key = dateObj.toISOString().split("T")[0]; // YYYY-MM-DD
      } else if (viewMode === "weekly") {
        const firstDay = new Date(dateObj);
        const dayOfWeek = dateObj.getDay();
        firstDay.setDate(dateObj.getDate() - dayOfWeek);
        key = firstDay.toISOString().split("T")[0]; // Week start
      } else if (viewMode === "monthly") {
        key = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}`;
      }

      if (!grouped[key]) {
        grouped[key] = { expense: 0, income: 0, date: key };
      }

      if (t.type === "expense") grouped[key].expense += t.amount;
      else grouped[key].income += t.amount;
    });

    return Object.values(grouped)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map((item) => {
        let label = "";
        const d = new Date(item.date);

        if (viewMode === "daily")
          label = d.toLocaleDateString(undefined, { day: "2-digit", month: "short" });
        else if (viewMode === "weekly")
          label = `Week of ${d.toLocaleDateString(undefined, {
            day: "2-digit",
            month: "short",
          })}`;
        else if (viewMode === "monthly")
          label = d.toLocaleDateString(undefined, { month: "short", year: "2-digit" });

        return { ...item, label };
      });
  }, [transactions, viewMode]);

  return (
    <div className="w-full bg-white p-4 rounded-xl shadow-md space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-700">
          Spending Over Time
        </h2>

        {/* 🧭 View mode toggle */}
        <div className="flex gap-2">
          {["daily", "weekly", "monthly"].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode as "daily" | "weekly" | "monthly")}
              className={`px-3 py-1 rounded-lg text-sm capitalize ${
                viewMode === mode
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="expense" fill="#ef4444" name="Expenses" radius={[6, 6, 0, 0]} />
          <Bar dataKey="income" fill="#22c55e" name="Income" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
