"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle, X } from "lucide-react";
import toast from "react-hot-toast";
import { Transaction } from "../types/transaction";
import { useCategories } from "../lib/hooks/useCategories";

type Props = { onSave: (tx: Transaction) => void };

export default function TransactionForm({ onSave }: Props) {
  const { categories } = useCategories();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !amount) return toast.error("Fill all required fields");
    const tx: Transaction = {
      id: crypto.randomUUID(),
      type,
      category,
      amount: parseFloat(amount),
      date: new Date().toISOString(),
      note: note || undefined,
    };
    onSave(tx);
    toast.success("Transaction saved!");
    setAmount("");
    setNote("");
    setCategory("");
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700 transition"
      >
        <PlusCircle size={18} /> Add Transaction
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray rounded-xl p-6 shadow-xl w-full max-w-md space-y-4"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">New Transaction</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="text-green-700 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div className="flex gap-2">
                  <select
                    value={type}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    onChange={(e) => setType(e.target.value as any)}
                    className="border p-2 rounded text-black"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border p-2 rounded flex-1 text-black"
                  >
                    <option value="">Select category</option>
                    {categories
  .filter(c => c.type === type)
  .map(c => (
    <option key={c.id} value={c.name}>{c.name}</option>
  ))}
                  </select>
                </div>
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Amount"
                  inputMode="decimal"
                  className="border p-2 rounded w-full text-white"
                />
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Note (optional)"
                  className="border p-2 rounded w-full text-white"
                />

                <button
                  type="submit"
                  className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
                >
                  Save
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
