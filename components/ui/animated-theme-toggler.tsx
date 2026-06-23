"use client";

import { Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/utils";

export type TransitionVariant =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "hexagon"
  | "rectangle"
  | "star";

interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button"> {
  duration?: number;
  variant?: TransitionVariant;
  fromCenter?: boolean;
  theme?: "light" | "dark";
  onThemeChange?: (theme: "light" | "dark") => void;
}

function polygonCollapsed(cx: number, cy: number, vertexCount: number): string {
  return `polygon(${Array.from(
    { length: vertexCount },
    () => `${cx}px ${cy}px`,
  ).join(", ")})`;
}

function getThemeTransitionClipPaths(
  variant: TransitionVariant,
  cx: number,
  cy: number,
  maxRadius: number,
  vw: number,
  vh: number,
): [string, string] {
  switch (variant) {
    case "circle":
      return [
        `circle(0px at ${cx}px ${cy}px)`,
        `circle(${maxRadius}px at ${cx}px ${cy}px)`,
      ];

    case "square": {
      const s = Math.max(Math.max(cx, vw - cx), Math.max(cy, vh - cy)) * 1.05;

      return [
        polygonCollapsed(cx, cy, 4),
        `polygon(
          ${cx - s}px ${cy - s}px,
          ${cx + s}px ${cy - s}px,
          ${cx + s}px ${cy + s}px,
          ${cx - s}px ${cy + s}px
        )`,
      ];
    }

    case "diamond": {
      const R = maxRadius * Math.SQRT2;
      return [
        polygonCollapsed(cx, cy, 4),
        `polygon(
          ${cx}px ${cy - R}px,
          ${cx + R}px ${cy}px,
          ${cx}px ${cy + R}px,
          ${cx - R}px ${cy}px
        )`,
      ];
    }

    case "triangle": {
      const scale = maxRadius * 2;
      const dx = (Math.sqrt(3) / 2) * scale;

      return [
        polygonCollapsed(cx, cy, 3),
        `polygon(
          ${cx}px ${cy - scale}px,
          ${cx + dx}px ${cy + scale / 2}px,
          ${cx - dx}px ${cy + scale / 2}px
        )`,
      ];
    }

    default:
      return [
        `circle(0px at ${cx}px ${cy}px)`,
        `circle(${maxRadius}px at ${cx}px ${cy}px)`,
      ];
  }
}

export const AnimatedThemeToggler = ({
  className,
  duration = 400,
  variant = "circle",
  fromCenter = false,
  theme,
  onThemeChange,
  ...props
}: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isControlled = theme !== undefined;
  const [internalDark, setInternalDark] = useState(false);

  const isDark = isControlled ? theme === "dark" : internalDark;

  useEffect(() => {
    if (isControlled) return;

    const update = () => {
      setInternalDark(document.documentElement.classList.contains("dark"));
    };

    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, [isControlled]);

  const toggleTheme = useCallback(() => {
    const button = buttonRef.current;
    if (!button) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const rect = button.getBoundingClientRect();

    const cx = fromCenter ? vw / 2 : rect.left + rect.width / 2;
    const cy = fromCenter ? vh / 2 : rect.top + rect.height / 2;

    const maxRadius = Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy));

    const newTheme = !isDark;

    const applyTheme = () => {
      if (isControlled) {
        onThemeChange?.(newTheme ? "dark" : "light");
      } else {
        setInternalDark(newTheme);
      }
    };

    if (!document.startViewTransition) {
      applyTheme();
      return;
    }

    const clipPath = getThemeTransitionClipPaths(
      variant,
      cx,
      cy,
      maxRadius,
      vw,
      vh,
    );

    const transition = document.startViewTransition(() => {
      flushSync(applyTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath },
        {
          duration,
          easing: "ease-in-out",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  }, [isDark, variant, fromCenter, duration, isControlled, onThemeChange]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      className={cn(
        "flex items-center justify-center",
        "p-2 w-10 h-10 rounded-full",
        "transition hover:bg-muted active:scale-95",
        className,
      )}
      {...props}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};
