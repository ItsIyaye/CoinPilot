// components/AchievementBadges.tsx
import React from "react";

type Props = {
  spent: number;
  budget: number;
};

const AchievementBadges = ({ spent, budget }: Props) => {
  const badges: { title: string; emoji: string; condition: boolean }[] = [
    {
      title: "Budget Starter",
      emoji: "🌱",
      condition: budget > 0,
    },
    {
      title: "Frugal Master",
      emoji: "💰",
      condition: spent < budget * 0.5,
    },
    {
      title: "Close Call",
      emoji: "⚡",
      condition: spent >= budget * 0.8 && spent <= budget,
    },
    {
      title: "Budget Breaker",
      emoji: "🔥",
      condition: spent > budget,
    },
  ];

  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">🏆 Achievements</h2>
      <div className="flex flex-wrap gap-3">
        {badges
          .filter((badge) => badge.condition)
          .map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg text-sm font-medium"
            >
              <span>{badge.emoji}</span> {badge.title}
            </div>
          ))}

        {badges.every((b) => !b.condition) && (
          <p className="text-gray-400 text-sm">No achievements yet. Keep budgeting!</p>
        )}
      </div>
    </div>
  );
};

export default AchievementBadges;
