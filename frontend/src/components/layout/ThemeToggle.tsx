import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

const THEME_KEY = "liftix-theme";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem(THEME_KEY) === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <Button
      aria-label="Toggle theme"
      title="Toggle theme"
      variant="ghost"
      size="sm"
      onClick={() => setIsDark((value) => !value)}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
};
