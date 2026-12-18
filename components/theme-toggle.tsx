"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      aria-label="Toggle light and dark mode"
      onClick={() =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
      size="icon"
      title="Toggle light and dark mode"
      type="button"
      variant="ghost"
    >
      <span className="relative grid size-4 place-items-center">
        <Sun aria-hidden="true" className="dark:hidden" />
        <Moon aria-hidden="true" className="hidden dark:block" />
      </span>
    </Button>
  );
}
