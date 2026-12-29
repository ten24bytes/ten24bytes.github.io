"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle({ onClick, children, ...props }: React.ComponentProps<"button">) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }}
    >
      {children}
    </button>
  );
}

export function ModeIcon() {
  return (
    <>
      <SunIcon aria-hidden="true" className="size-full dark:hidden" />
      <MoonIcon aria-hidden="true" className="hidden size-full dark:block" />
    </>
  );
}
