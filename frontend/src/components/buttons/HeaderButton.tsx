import {HEADER_BUTTON_STYLES} from "@/constants";
import React from "react";

interface ButtonProps {
    onClick: () => void;
    className?: string;
    title: string
    icon: React.JSX.Element
}

/**
 * Trigger button to open the authentication modal
 */
export function HeaderButton(props: ButtonProps) {
    return (
        <button
            type="button"
            onClick={props.onClick}
            className={`${HEADER_BUTTON_STYLES} ${props.className}`.trim()}
        >
            <span className='w-3.5 h-3.5 ${props.className}'>{props.icon}</span>
            <span>{props.title}</span>
        </button>
    );
}