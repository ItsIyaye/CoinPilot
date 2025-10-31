// components/ForecastCard.tsx
import React from "react";

type Props = {
  spent: number;
  budget: number;
};

const ForecastCard = ({ spent, budget }: Props) => {
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const currentDay = today.getDate();

  const dailyAvg = spent / currentDay;
  const forecast = Math.round(dailyAvg * daysInMonth);

  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <h2 className="text-lg font-semibold text-gray-700 mb-2">📊 Spending Forecast</h2>
      <p className="text-gray-600">
        Based on your current pace, you may spend around:
      </p>
      <p
        className={`text-2xl font-bold mt-2 ${
          forecast > budget ? "text-red-500" : "text-green-600"
        }`}
      >
        {forecast.toLocaleString()} / {budget.toLocaleString()}
      </p>
      {forecast > budget ? (
        <p className="text-red-400 text-sm mt-1">⚠️ You might overshoot your budget!</p>
      ) : (
        <p className="text-green-500 text-sm mt-1">✅ You’re on track to save this month.</p>
      )}
    </div>
  );
};

export default ForecastCard;
