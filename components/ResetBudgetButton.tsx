// components/ResetBudgetButton.tsx
"use client";
import { useBudget } from "../lib/hooks/useBudget";
import toast from "react-hot-toast";

export default function ResetBudgetButton() {
  const { budget, resetBudget } = useBudget();

  if (budget === null || budget <= 0) return null;

  const handleReset = () => {
    resetBudget();
    toast("Budget reset — please set a new one", { icon: "🔄" });
  };

  return (
    <button
      onClick={handleReset}
      className="text-sm text-red-500   border-2 bg-white rounded p-2"
    >
      Reset Budget
    </button>
  );
}
