import React, { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Fades + slides its children up the first time they scroll into view.
 * Falls back to "always visible" when IntersectionObserver isn't available (e.g. tests).
 */
export function Reveal({
    children,
    className = "",
    delayMs = 0,
    immediate = false,
}: {
    children: React.ReactNode;
    className?: string;
    delayMs?: number;
    /** fade in right away on mount instead of waiting to be scrolled into view */
    immediate?: boolean;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(
        () => immediate || typeof IntersectionObserver === "undefined" || prefersReducedMotion()
    );

    useEffect(() => {
        if (visible || !ref.current) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            // threshold 0: reveal as soon as any part shows (cards can be taller than the screen)
            { threshold: 0, rootMargin: "0px 0px -60px 0px" }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [visible]);

    return (
        <div
            ref={ref}
            className={`${immediate ? "anim-fade-up" : `reveal ${visible ? "is-visible" : ""}`} ${className}`}
            style={{ "--delay": `${delayMs}ms` } as React.CSSProperties}
        >
            {children}
        </div>
    );
}

export type TypeSegment = { text: string; className?: string };

/**
 * Types out a list of differently-styled text segments one character at a time,
 * with a blinking caret. Untyped characters are rendered invisibly so the layout
 * never shifts while typing.
 */
export function Typewriter({
    segments,
    startDelayMs = 300,
    charDelayMs = 65,
    caretClassName = "",
}: {
    segments: TypeSegment[];
    startDelayMs?: number;
    charDelayMs?: number;
    caretClassName?: string;
}) {
    const total = segments.reduce((n, s) => n + s.text.length, 0);
    const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0));
    const [showCaret, setShowCaret] = useState(() => !prefersReducedMotion());

    useEffect(() => {
        if (count >= total) {
            // keep the caret blinking briefly after typing finishes, then hide it
            const t = window.setTimeout(() => setShowCaret(false), 2400);
            return () => window.clearTimeout(t);
        }
        const t = window.setTimeout(
            () => setCount((c) => c + 1),
            count === 0 ? startDelayMs : charDelayMs
        );
        return () => window.clearTimeout(t);
    }, [count, total, startDelayMs, charDelayMs]);

    let remaining = count;
    let caretPlaced = false;

    return (
        <span aria-label={segments.map((s) => s.text).join("")} >
            {segments.map((seg, i) => {
                const shown = Math.max(0, Math.min(seg.text.length, remaining));
                remaining -= shown;
                const isCaretHere = !caretPlaced && (shown < seg.text.length || i === segments.length - 1);
                if (isCaretHere) caretPlaced = true;
                return (
                    <span key={i} aria-hidden="true" className={`relative whitespace-pre-wrap ${seg.className ?? ""}`}>
                        {seg.text.slice(0, shown)}
                        {isCaretHere && showCaret && (
                            <span className={`type-caret ${caretClassName}`} />
                        )}
                        <span className="opacity-0">{seg.text.slice(shown)}</span>
                    </span>
                );
            })}
        </span>
    );
}

/** Total time (ms) a Typewriter with these settings takes — handy for chaining delays. */
export const typewriterDuration = (segments: TypeSegment[], startDelayMs = 300, charDelayMs = 65) =>
    startDelayMs + (segments.reduce((n, s) => n + s.text.length, 0) - 1) * charDelayMs;
