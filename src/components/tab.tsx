//import { useState } from "react";
import React from "react";
import { tabColorActive, tabColorPressed, tabText, tabColorActiveHover, tabColorPressedHover, labels, tabminHeight, tabminPaddingX, tabminWidth, tabminPaddingY } from "./utils";

// ---- Tab color tokens ----


type TabProps = {
    children?: React.ReactNode;        // label/content inside the tab
    className?: string;

    // Controlled/uncontrolled active state
    active?: boolean;                  // if provided → controlled
    defaultActive?: boolean;           // initial state when uncontrolled
    onActiveChange?: (next: boolean) => void;

    disabled?: boolean;
    setCurrentPage?: (page: string) => void;
    setPageToResearch: (setCurrentPage: (page: string) => void) => void;
    setPageToCoding: (setCurrentPage: (page: string) => void) => void;
    setPageToDesign: (setCurrentPage: (page: string) => void) => void;
    setPageToHome: (setCurrentPage: (page: string) => void) => void;
    setPageToGameDesign: (setCurrentPage: (page: string) => void) => void;

    // Colors: are static gloabls

    // Layout tokens

} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">;

const hex6 = /^#([0-9A-Fa-f]{6})$/;

const Tab = React.forwardRef<HTMLButtonElement, TabProps>(function Tab(
    {
        children,
        className = "",
        active,                      // controlled value if defined
        defaultActive = false,       // uncontrolled initial
        onActiveChange,
        disabled = false,
        setCurrentPage,
        setPageToResearch,
        setPageToCoding,
        setPageToDesign,
        setPageToHome,
        setPageToGameDesign,
        ...rest
    },
    ref
) {
    // Validate colors once (throws in dev if wrong)
    if (![tabColorActive, tabColorActiveHover, tabColorPressed, tabColorPressedHover].every(c => hex6.test(c))) {
        throw new Error("All tab colors must be hex of form #RRGGBB");
    }

    // Controlled–uncontrolled
    const [internal, setInternal] = React.useState(defaultActive);
    const isControlled = active !== undefined;
    const isActive = isControlled ? !!active : internal;

    const setActive = (next: boolean) => {
        if (!isControlled) setInternal(next);
        onActiveChange?.(next);
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        const label: string = (e.target as HTMLElement).innerText;
        rest.onClick?.(e);
        if (disabled) return;
        if (!isActive) {
            setActive(true);
            switch (label) {
                case "Research":
                    setPageToResearch!((page) => setCurrentPage!(page));
                    break;
                case "Code":
                    setPageToCoding!((page) => setCurrentPage!(page));
                    break;
                case "Design":
                    setPageToDesign!((page) => setCurrentPage!(page));
                    break;
                case "Game Design":
                    setPageToGameDesign!((page) => setCurrentPage!(page));
                    break;
                default:
                    setPageToHome!((page) => setCurrentPage!(page));
            }
        } else {
            setActive(false);
            setPageToHome!((page) => setCurrentPage!(page));
        }
        window.scrollTo(0, 0);
    };

    return (
        <div className="flex flex-col flex-grow">
            <button
                ref={ref}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-disabled={disabled || undefined}
                disabled={disabled}
                onClick={handleClick}
                style={{
                    ["--tab-bg"]: isActive ? tabColorPressed : tabColorActive,
                    ["--tab-hover"]: isActive ? tabColorPressedHover : tabColorActiveHover,
                    minWidth: tabminWidth,
                    minHeight: tabminHeight,
                    padding: `${tabminPaddingY} ${tabminPaddingX}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row", // Ensure horizontal alignment
                    flexGrow: 1, // Allow the button to expand in size
                } as React.CSSProperties}
                className={`
                    w-full h-full
        rounded-md font-medium
        ${tabText + '\n'}
        bg-[var(--tab-bg)] ${isActive ? "shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)] ring-inset ring-1 ring-black/10" : ""} hover:bg-[var(--tab-hover)]/50
        ${disabled ? "opacity-50 cursor-not-allowed" : `
        transition duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]
        hover:scale-105 hover:shadow-[0_6px_12px_-2px_rgba(0,0,0,0.35)]
        focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-[#4EC9B0] focus-visible:outline-offset-2
        active:scale-95 active:translate-y-0.5 active:brightness-90
        active:shadow-[inset_0_6px_10px_0_rgba(0,0,0,0.45)]
        active:duration-75 active:ease-out
        motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100
        cursor-pointer`}
        ${className}
      `}
                {...rest}
            >
                {children}
            </button>
        </div>
    );
});

export function TabList({ currentPage, onSelect, setPageToResearch, setPageToCoding, setPageToDesign, setPageToHome, setPageToGameDesign }: { currentPage: string; onSelect: (label: string) => void; setPageToResearch: (setCurrentPage: (page: string) => void) => void; setPageToCoding: (setCurrentPage: (page: string) => void) => void; setPageToDesign: (setCurrentPage: (page: string) => void) => void; setPageToHome: (setCurrentPage: (page: string) => void) => void; setPageToGameDesign: (setCurrentPage: (page: string) => void) => void; }) {
    return (
        <div role="tablist" aria-label="Example" className="flex w-full h-full gap-2 md:gap-10 flex-nowrap justify-center px-2">
            {labels.map((label, i) => (
                // tabs fade up one after another on first load
                <div
                    key={label}
                    className="flex-grow anim-fade-up"
                    style={{ "--delay": `${150 + i * 80}ms` } as React.CSSProperties}
                >
                    <Tab
                        active={currentPage === label}                // controlled
                        onActiveChange={() => currentPage !== label ? onSelect(label) : onSelect("Home")}  // will switch to home if clicked again
                        setPageToResearch={setPageToResearch}
                        setPageToCoding={setPageToCoding}
                        setPageToDesign={setPageToDesign}
                        setPageToHome={setPageToHome}
                        setPageToGameDesign={setPageToGameDesign}
                    >
                        {label}
                    </Tab>
                </div>
            ))}
        </div>
    );
}

export function TabListWrapper({ currentPage, onSelect, setPageToResearch, setPageToCoding, setPageToDesign, setPageToHome, setPageToGameDesign }: { currentPage: string; onSelect: (label: string) => void; setPageToResearch: (setCurrentPage: (page: string) => void) => void; setPageToCoding: (setCurrentPage: (page: string) => void) => void; setPageToDesign: (setCurrentPage: (page: string) => void) => void; setPageToHome: (setCurrentPage: (page: string) => void) => void; setPageToGameDesign: (setCurrentPage: (page: string) => void) => void; }) {
    return (
        <TabList currentPage={currentPage} onSelect={onSelect} setPageToResearch={setPageToResearch} setPageToCoding={setPageToCoding} setPageToDesign={setPageToDesign} setPageToHome={setPageToHome} setPageToGameDesign={setPageToGameDesign} />

    );
}