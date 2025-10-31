// components/BudgetModal.tsx
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useBudget } from "../lib/hooks/useBudget";

export default function BudgetModal() {
  const { budget, saveBudget, isReady } = useBudget();
  const [value, setValue] = useState("");

  // wait until hook has read localStorage to decide
  if (!isReady || (budget !== null && budget > 0)) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-xl p-6 shadow-lg w-full max-w-sm space-y-4"
      >
        <h2 className="text-xl font-bold text-gray-800">Set Your Monthly Budget</h2>
        <input
          type="number"
          placeholder="Enter amount"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border rounded p-2 w-full"
        />
        <button
          onClick={() => {
            if (!value) return;
            saveBudget(parseFloat(value));
          }}
          className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
        >
          Save Budget
        </button>
      </motion.div>
    </motion.div>
  );
}
