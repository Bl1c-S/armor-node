"use client";

import React, { useState, useRef } from "react";
import { useOnClickOutside } from "@/hooks";
import { ThemeMode, THEMES } from "@/types/theme";
import { IconSun, IconMoon, IconSystem, IconCheck } from "./Icons";
import { useIsMounted } from "@/hooks/useIsMounted";
import { LoadingCrutch } from "@/components/ui/LoadingCrutch";
import { useThemeManager } from "@/hooks/useThemeManager";
import { Dropdown } from "@/components/buttons/DropdownButton";

export function ThemeToggle() {
  const isMounted = useIsMounted();

  const { theme, setTheme } = useThemeManager();
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

  if (!isMounted) {
    return <LoadingCrutch />;
  }

  return (
    <Dropdown
      ariaLabel="Theme options menu"
      menuWidth="w-36"
      triggerContent={
        <>
          {theme === THEMES.LIGHT && (
            <IconSun className="w-3.5 h-3.5 text-current" />
          )}
          {theme === THEMES.SYSTEM && (
            <IconSystem className="w-3.5 h-3.5 text-current" />
          )}
          {theme === THEMES.DARK && (
            <IconMoon className="w-3.5 h-3.5 text-current" />
          )}
          <span className="text-xs font-semibold capitalize">{theme}</span>
        </>
      }
    >
      {({ close }) =>
        Object.values(THEMES).map((themeOption) => (
          <ThemeMenuItem
            key={themeOption}
            mode={themeOption as ThemeMode}
            currentTheme={theme}
            onSelect={() => {
              setTheme(themeOption as ThemeMode);
              close();
            }}
          />
        ))
      }
    </Dropdown>
  );
}

function ThemeMenuItem({
  mode,
  currentTheme,
  onSelect,
}: {
  mode: ThemeMode;
  currentTheme: ThemeMode;
  onSelect: () => void;
}) {
  const isSelected = currentTheme === mode;

  const Icon =
    mode === THEMES.LIGHT
      ? IconSun
      : mode === THEMES.DARK
        ? IconMoon
        : IconSystem;

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={isSelected}
      onClick={onSelect}
      className={`w-full flex items-center justify-between px-3 py-2 rounded text-xs font-medium transition-colors ${
        isSelected
          ? "bg-primary text-primary-foreground font-bold shadow-sm"
          : "text-foreground hover:bg-muted"
      }`}
    >
      <div className="flex items-center gap-2">
        <Icon className="w-3.5 h-3.5" />
        <span className="capitalize">{mode}</span>
      </div>
      {isSelected && <IconCheck className="w-3.5 h-3.5" />}
    </button>
  );
}
