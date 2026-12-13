"use client";

import React, { useState, useRef } from "react";
import { useLanguageManager } from "@/hooks/useLanguageManager";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useOnClickOutside } from "@/hooks";
import { LG_SUPPORTED } from "@/types/i18n";
import { IconGlobe, IconCheck } from "./Icons";
import { LoadingCrutch } from "@/components/ui/LoadingCrutch";
import { Dropdown } from "@/components/buttons/DropdownButton";

export function LanguageToggle() {
  const isMounted = useIsMounted();
  const { currentLanguage, setLanguage } = useLanguageManager();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

  if (!isMounted) {
    return <LoadingCrutch />;
  }

  const selected =
    LG_SUPPORTED.find((l) => l.code === currentLanguage) || LG_SUPPORTED[0];

  return (
    <Dropdown
      ariaLabel="Language options menu"
      menuWidth="w-40"
      triggerContent={
        <>
          <IconGlobe className="w-3.5 h-3.5 text-current" />
          <span className="text-xs font-semibold uppercase">
            {selected.short}
          </span>
        </>
      }
    >
      {({ close }) =>
        LG_SUPPORTED.map((lang) => {
          const isSelected = lang.code === currentLanguage;
          return (
            <button
              key={lang.code}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              onClick={() => {
                setLanguage(lang.code);
                close();
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded text-xs font-medium transition-colors ${
                isSelected
                  ? "bg-primary text-primary-foreground font-bold shadow-sm"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold">{lang.label}</span>
              </div>
              {isSelected ? (
                <IconCheck className="w-3.5 h-3.5" />
              ) : (
                <span className="text-[10px] text-muted-foreground font-semibold uppercase">
                  {lang.short}
                </span>
              )}
            </button>
          );
        })
      }
    </Dropdown>
  );
}
