// components/ChangeBudgetButton.tsx
"use client";
import { useBudget } from "../lib/hooks/useBudget";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ChangeBudgetButton() {
  const { budget, saveBudget } = useBudget();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(budget?.toString() ?? "");

  if (budget === null) return null; // only show after budget is set

  const handleSave = () => {
    if (!value.trim()) return;
    saveBudget(parseFloat(value));
    setEditing(false);
    toast.success("Budget updated!");
  };

  return (
    <div className="flex items-center gap-3 mt-2">
      {editing ? (
        <>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border rounded p-2 w-28"
            autoFocus
          />
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Save
          </button>
          <button
            onClick={() => setEditing(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          onClick={() => {
            setEditing(true);
            setValue(budget?.toString() ?? "");
          }}
          className="text-sm text-white   border-2 bg-green-300 rounded p-2">
          Change Budget
        </button>
      )}
    </div>
  );
}
