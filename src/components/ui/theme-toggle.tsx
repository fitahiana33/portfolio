"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { usePortfolioTheme } from "@/components/providers/theme-provider";

type Theme = "light" | "dark" | "system";
type ThemeLabels = { choose: string; light: string; dark: string; system: string };

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle({ labels = { choose: "Choisir le thème", light: "Thème clair", dark: "Thème sombre", system: "Thème système" } }: { labels?: ThemeLabels }) {
  const { theme, setTheme } = usePortfolioTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const activeTheme = mounted ? theme : "system";
  const options: { value: Theme; label: string; Icon: typeof Sun }[] = [
    { value: "light", label: labels.light, Icon: Sun },
    { value: "dark", label: labels.dark, Icon: Moon },
    { value: "system", label: labels.system, Icon: Monitor },
  ];

  return (
    <div role="group" aria-label={labels.choose} className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface p-1">
      {options.map(({ value, label, Icon }) => (
        <IconButton
          key={value}
          label={label}
          title={label}
          variant="ghost"
          aria-pressed={activeTheme === value}
          disabled={!mounted}
          onClick={() => setTheme(value)}
          className={activeTheme === value ? "bg-surface-muted text-primary" : "text-muted-foreground"}
        >
          <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
        </IconButton>
      ))}
    </div>
  );
}
