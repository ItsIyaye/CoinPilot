"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTransactions } from "@/lib/hooks/useTransactions";
import { useBudgetStats } from "@/lib/hooks/useBudgetStats";

interface Achievement {
  title: string;
  emoji: string;
  condition: boolean;
  xp: number;
  description: string; // tooltip text
}

interface ArchivedMonth {
  month: string;
  income: number;
  expenses: number;
  balance: number;
  budget: number;
}

export default function AchievementsPage() {
  const { transactions } = useTransactions();
  const { budget, income, expenses, balance } = useBudgetStats(transactions);

  // 🏆 Define all achievements
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allAchievements: Achievement[] = [
    {
      title: "Budget Starter",
      emoji: "🌱",
      condition: budget > 0,
      xp: 50,
      description: "Set your first monthly budget.",
    },
    {
      title: "Frugal Master",
      emoji: "💰",
      condition: expenses < budget * 0.5,
      xp: 75,
      description: "Keep expenses below 50% of your budget.",
    },
    {
      title: "Close Call",
      emoji: "⚡",
      condition: expenses >= budget * 0.8 && expenses <= budget,
      xp: 60,
      description: "Spend between 80% and 100% of your budget.",
    },
    {
      title: "Budget Breaker",
      emoji: "🔥",
      condition: expenses > budget,
      xp: 20,
      description: "Go over your budget for the month.",
    },
    {
      title: "Earner",
      emoji: "💵",
      condition: income > 0,
      xp: 40,
      description: "Add your first income transaction.",
    },
    {
      title: "Saver",
      emoji: "🏦",
      condition: balance > 0,
      xp: 80,
      description: "Finish the month with a positive balance.",
    },
    {
      title: "Big Saver",
      emoji: "💎",
      condition: balance >= budget * 0.25,
      xp: 100,
      description: "Save at least 25% of your budget.",
    },
  ];

  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [showArchives, setShowArchives] = useState(false);
  const [archives, setArchives] = useState<ArchivedMonth[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);

  // 🧠 Load unlocked achievements
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("achievements") || "[]");
    setUnlocked(stored);
  }, []);

  // 🔓 Unlock new ones when conditions are met
  useEffect(() => {
    const newlyUnlocked = allAchievements
      .filter((a) => a.condition && !unlocked.includes(a.title))
      .map((a) => a.title);

    if (newlyUnlocked.length > 0) {
      const updated = [...unlocked, ...newlyUnlocked];
      setUnlocked(updated);
      localStorage.setItem("achievements", JSON.stringify(updated));
    }
  }, [budget, income, expenses, balance, unlocked, allAchievements]);

  // 🗂 Load archives
  useEffect(() => {
    const savedArchives = JSON.parse(localStorage.getItem("archivedHistory") || "[]");
    setArchives(savedArchives);
  }, []);

  // ⚡ Calculate XP progress
  const totalXP = allAchievements.reduce((sum, a) => sum + a.xp, 0);
  const currentXP = allAchievements
    .filter((a) => unlocked.includes(a.title))
    .reduce((sum, a) => sum + a.xp, 0);

  const xpPercent = Math.min((currentXP / totalXP) * 100, 100);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-10">
      <h1 className="text-2xl font-bold text-gray-500">Your Achievements</h1>

      {/* 🧭 XP Progress Bar */}
      <div className="bg-white rounded-lg shadow p-4 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>XP Progress</span>
          <span>
            {currentXP} / {totalXP} XP
          </span>
        </div>
        <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${xpPercent}%` }}
            transition={{ duration: 0.8 }}
            className="h-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
          />
        </div>
      </div>

      {/* 🏅 Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {allAchievements.map((a, i) => {
          const isUnlocked = unlocked.includes(a.title);
          const tooltipText = isUnlocked
            ? `✅ Unlocked! (+${a.xp} XP)  ${a.description}`
            : `🔒 ${a.description}`;

          return (
            <motion.div
              key={i}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onMouseEnter={() => setHovered(a.title)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-lg shadow p-4 flex flex-col items-center justify-center text-center space-y-2 transition cursor-pointer ${
                isUnlocked ? "bg-white hover:shadow-md" : "bg-gray-100 opacity-60"
              }`}
            >
              <span className="text-4xl">{isUnlocked ? a.emoji : "🔒"}</span>
              <span
                className={`font-semibold ${
                  isUnlocked ? "text-gray-700" : "text-gray-500"
                }`}
              >
                {a.title}
              </span>
              <span className="text-xs text-gray-500">{a.xp} XP</span>

              {/* 🪄 Tooltip (Dynamic Text) */}
              <AnimatePresence>
                {hovered === a.title && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-10 px-3 py-2 rounded-lg shadow-lg text-xs w-48 ${
                      isUnlocked
                        ? "bg-green-600 text-white"
                        : "bg-gray-800 text-white"
                    }`}
                  >
                    {tooltipText}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* 🗂 Archived History */}
      <div className="mt-10">
        <button
          onClick={() => setShowArchives(!showArchives)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          {showArchives ? "Hide Archived History" : "📅 View Archived History"}
        </button>

        {showArchives && (
          <div className="mt-6 bg-white rounded-lg shadow p-6 space-y-4">
            {archives.length === 0 ? (
              <p className="text-gray-500 text-center">
                No archived months yet.
              </p>
            ) : (
              archives.map((month, idx) => (
                <div
                  key={idx}
                  className="border-b last:border-none pb-4 mb-4 last:mb-0 space-y-2"
                >
                  <h3 className="text-lg font-semibold text-gray-800">
                    {month.month}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Income: ${month.income.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Expenses: ${month.expenses.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Balance:{" "}
                    <span
                      className={
                        month.balance >= 0 ? "text-green-600" : "text-red-600"
                      }
                    >
                      ${month.balance.toFixed(2)}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Budget: ${month.budget.toFixed(2)}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
