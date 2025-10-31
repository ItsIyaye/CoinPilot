"use client";
import { Transaction } from "../types/transaction";
import toast from "react-hot-toast";

type Props = {
  transactions: Transaction[];
  onDelete: (id: string) => void;
};

export default function TransactionsList({ transactions, onDelete }: Props) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-3 text-black">Transactions</h3>
      <ul className="space-y-2">
        {transactions.length === 0 && (
          <li className="text-sm text-gray-700">No transactions yet.</li>
        )}
        {transactions.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <div>
              <div className="font-medium text-black">
                {t.category}{" "}
                <span className="text-xs text-gray-700">
                  · {new Date(t.date).toLocaleDateString()}
                </span>
              </div>
              {t.note && <div className="text-sm text-gray-700">{t.note}</div>}
            </div>
            <div className="flex items-center gap-3">
              <div
                className={`font-semibold ${
                  t.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
              </div>
              <button
                onClick={() => {
                  onDelete(t.id);
                  toast("Transaction removed", { icon: "🗑️" });
                }}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
