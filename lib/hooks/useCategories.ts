"use client";
import { useState, useEffect } from "react";

export interface Category {
  id: string;
  name: string;
  type: "income" | "expense";
  emoji?: string;   // <--- add this
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("categories");
    if (stored) setCategories(JSON.parse(stored));
  }, []);

  const addCategory = (cat: Category) => {
    const updated = [...categories, cat];
    setCategories(updated);
    localStorage.setItem("categories", JSON.stringify(updated));
  };

  const updateCategory = (id: string, name: string) => {
    const updated = categories.map(c => (c.id === id ? { ...c, name } : c));
    setCategories(updated);
    localStorage.setItem("categories", JSON.stringify(updated));
  };

  const removeCategory = (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    setCategories(updated);
    localStorage.setItem("categories", JSON.stringify(updated));
  };

  return { categories, addCategory, updateCategory, removeCategory };
}
