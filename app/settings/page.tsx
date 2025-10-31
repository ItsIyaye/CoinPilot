// app/settings/page.tsx
"use client";
import { useSettings } from "@/lib/hooks/useSettings";

export default function SettingsPage() {
  const { settings, updateSettings, isReady } = useSettings();

  if (!isReady) return <div className="p-6 text-gray-500">Loading settings…</div>;

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Preferred Currency</span>
          <select
            value={settings.currency}
            onChange={(e) => updateSettings({ currency: e.target.value })}
            className="border rounded p-2 w-full"
          >
            <option value="USD">USD — US Dollar</option>
            <option value="NGN">NGN — Nigerian Naira</option>
            <option value="EUR">EUR — Euro</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="JPY">JPY — Japanese Yen</option>
            <option value="CAD">CAD — Canadian Dollar</option>
          </select>
        </label>
      </div>
    </div>
  );
}
