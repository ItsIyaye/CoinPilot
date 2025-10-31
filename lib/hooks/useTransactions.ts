// lib/hooks/useTransactions.ts
import { useLocalStorage } from "./useLocalStorage";
import { Transaction } from "../../types/transaction";

export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>("transactions", []);

  function addTransaction(payload: Omit<Transaction, "id" | "date">) {
    const newTx: Transaction = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ...payload,
    };
    setTransactions(prev => [newTx, ...prev]);
  }

  function deleteTransaction(id: string) {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  function updateTransaction(updated: Transaction) {
    setTransactions(prev => prev.map(t => (t.id === updated.id ? updated : t)));
  }

  return { transactions, addTransaction, deleteTransaction, updateTransaction, setTransactions };
}
