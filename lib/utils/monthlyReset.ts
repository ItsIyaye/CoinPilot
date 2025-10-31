// lib/utils/monthlyReset.ts

export function handleMonthlyReset() {
  if (typeof window === "undefined") return; // prevent SSR errors

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${now.getMonth() + 1}`;
  const lastReset = localStorage.getItem("lastReset");

  // Only reset if new month has started
  if (lastReset !== currentMonth) {
    console.log("🔄 Monthly reset triggered...");

    // Optional: archive old transactions
    const oldTransactions = localStorage.getItem("transactions");
    if (oldTransactions) {
      const archive = JSON.parse(localStorage.getItem("archivedTransactions") || "[]");
      archive.push({
        month: lastReset || "unknown",
        data: JSON.parse(oldTransactions),
      });
      localStorage.setItem("archivedTransactions", JSON.stringify(archive));
    }

    // Clear current month data
    localStorage.removeItem("transactions");
    localStorage.removeItem("budget"); // or reset to default if needed
    localStorage.removeItem("income");
    localStorage.removeItem("expenses");
    localStorage.removeItem("balance");

    // Update month tracker
    localStorage.setItem("lastReset", currentMonth);

    console.log("✅ Budget planner reset for a new month!");
  }
}
