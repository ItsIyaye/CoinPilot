// lib/hooks/useBudget.ts
"use client";
import { useState, useEffect } from "react";

export function useBudget() {
  const [budget, setBudget] = useState<number | null>(null);
  const [isReady, setIsReady] = useState(false); // ✅ new flag

  useEffect(() => {
    const stored = localStorage.getItem("monthlyBudget");
    if (stored !== null) setBudget(parseFloat(stored));
    setIsReady(true); // mark hook ready once we checked localStorage
  }, []);

  const saveBudget = (value: number) => {
    setBudget(value);
    localStorage.setItem("monthlyBudget", value.toString());
  };

  const resetBudget = () => {
    setBudget(null);
    localStorage.removeItem("monthlyBudget");
  };

  return { budget, saveBudget, resetBudget, isReady };
}
