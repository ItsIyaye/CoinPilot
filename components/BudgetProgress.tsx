

// "use client";

// import { motion } from "framer-motion";

// type Props = {
//   spent: number | string;
//   limit: number | string;
//   currency?: string;
// };

// export default function BudgetProgress({ spent, limit, currency = "USD" }: Props) {
//   // ✅ Ensure numbers
//   const numericSpent = Number(spent) || 0;
//   const numericLimit = Number(limit) || 0;

//   // ✅ Calculate progress (can go above 100%)
//   const progress = numericLimit > 0 ? (numericSpent / numericLimit) * 100 : 0;

//   // ✅ Format currency safely
//   const formattedSpent = numericSpent.toLocaleString(undefined, {
//     style: "currency",
//     currency,
//     minimumFractionDigits: 2,
//   });

//   const formattedLimit = numericLimit.toLocaleString(undefined, {
//     style: "currency",
//     currency,
//     minimumFractionDigits: 2,
//   });

//   // ✅ Handle color logic including "over budget"
//   let colorClass = "bg-green-500";
//   if (progress >= 75 && progress < 100) colorClass = "bg-yellow-500";
//   else if (progress >= 100) colorClass = "bg-red-500";

//   // ✅ Cap the filled bar visually at 100%
//   const barWidth = Math.min(progress, 100);

//   return (
//     <div className="w-full space-y-2">
//       <div className="flex justify-between text-sm text-gray-600">
//         <span>Budget Progress</span>
//         <span>
//           {formattedSpent} / {formattedLimit}
//         </span>
//       </div>

//       <div className="relative w-full bg-gray-200 rounded-full h-6 overflow-hidden">
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: `${barWidth}%` }}
//           transition={{ duration: 0.8 }}
//           className={`h-6 rounded-full ${colorClass}`}
//         />

//         <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
//           {progress.toFixed(0)}%
//         </div>
//       </div>

//       {progress > 100 && (
//         <p className="text-xs text-red-600 text-center font-medium mt-1">
//           ⚠️ You&apos;ve exceeded your budget by {(progress - 100).toFixed(1)}%
//         </p>
//       )}
//     </div>
//   );
// }


"use client";

import { motion } from "framer-motion";

type Props = {
  spent: number | string;
  limit: number | string;
  currency?: string;
};

export default function BudgetProgress({
  spent,
  limit,
  currency = "USD",
}: Props) {
  // Ensure values are numeric
  const numericSpent = Number(spent) || 0;
  const numericLimit = Number(limit) || 0;

  // Calculate progress (can go above 100%)
  const progress = numericLimit > 0 ? (numericSpent / numericLimit) * 100 : 0;

  // Format currency values
  const formattedSpent = numericSpent.toLocaleString(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  });

  const formattedLimit = numericLimit.toLocaleString(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  });

  // Choose color
  let colorClass = "bg-green-500";
  if (progress >= 75 && progress < 100) colorClass = "bg-yellow-500";
  else if (progress >= 100) colorClass = "bg-red-600";

  // Handle width – allow overflow past 100%
  const barWidth = `${Math.min(progress, 150)}%`; // Cap overflow visually at 150%

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between text-sm text-gray-600">
        <span>Budget Progress</span>
        <span>
          {formattedSpent} / {formattedLimit}
        </span>
      </div>

      {/* Outer container */}
      <div className="relative w-full bg-gray-200 rounded-full h-6 overflow-visible">
        {/* Inner animated bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: barWidth }}
          transition={{ duration: 0.8 }}
          className={`h-6 rounded-full shadow-md ${colorClass}`}
          style={{
            boxShadow:
              progress > 100
                ? "0 0 10px rgba(220,38,38,0.6)" // red glow when over
                : "0 0 5px rgba(34,197,94,0.4)", // green/yellow soft glow
          }}
        />

        {/* Percentage text */}
        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
          {progress.toFixed(0)}%
        </div>
      </div>

      {/* Over-budget message */}
      {progress > 100 && (
        <p className="text-xs text-red-600 text-center font-medium mt-1">
          ⚠️ You&apos;ve exceeded your budget by {(progress - 100).toFixed(1)}%
        </p>
      )}
    </div>
  );
}
