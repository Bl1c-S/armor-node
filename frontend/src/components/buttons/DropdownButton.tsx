"use client";

import React, { useState, useRef, ReactNode } from "react";
import { useOnClickOutside } from "@/hooks";
import { HEADER_BUTTON_STYLES } from "@/constants";
import {IconChevronDown} from "@/components/ui";

interface DropdownProps {
    /** The content to show inside the trigger button (e.g., Icon and current selection text) */
    triggerContent: ReactNode;
    /** The accessible label for the button */
    ariaLabel: string;
    /** Width class for the dropdown menu (e.g., "w-36", "w-40") */
    menuWidth?: string;
    /** A render prop function that receives the `close` method so menu items can close the dropdown when clicked */
    children: (props: { close: () => void }) => ReactNode;
}

export function Dropdown({
                             triggerContent,
                             ariaLabel,
                             menuWidth = "w-40",
                             children,
                         }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useOnClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

    const close = () => setIsOpen(false);

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            {/* Trigger Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-label={ariaLabel}
                className={HEADER_BUTTON_STYLES}
            >
                {/* Render whatever the parent wants inside the button */}
                {triggerContent}

                <IconChevronDown
                    className={`w-3.5 h-3.5 text-current/80 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {/* Dropdown Menu Container */}
            {isOpen && (
                <div
                    role="menu"
                    aria-orientation="vertical"
                    className={`absolute right-0 mt-2 ${menuWidth} rounded-md border border-card-border bg-card p-1 shadow-xl shadow-black/15 z-50 animate-in fade-in zoom-in-95 duration-100`}
                >
                    {/* Render the menu items, passing the close function down */}
                    {children({ close })}
                </div>
            )}
        </div>
    );
}