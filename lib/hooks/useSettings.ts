// lib/hooks/useSettings.ts
"use client";
import { useEffect, useState } from "react";

type Settings = {
  currency: string;
};

const DEFAULT_SETTINGS: Settings = { currency: "USD" };

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("appSettings");
    if (stored) {
      try {
        setSettings(JSON.parse(stored));
      } catch {
        setSettings(DEFAULT_SETTINGS);
      }
    }
    setIsReady(true);
  }, []);

  const updateSettings = (partial: Partial<Settings>) => {
    const updated = { ...settings, ...partial };
    setSettings(updated);
    localStorage.setItem("appSettings", JSON.stringify(updated));
  };

  return { settings, updateSettings, isReady };
}
