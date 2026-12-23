"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "motion/react"
import { Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? resolvedTheme === "dark" : false

  const toggleTheme = async () => {
    const nextTheme = isDark ? "light" : "dark"

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (
      typeof document.startViewTransition !== "function" ||
      prefersReducedMotion ||
      !buttonRef.current
    ) {
      setTheme(nextTheme)
      return
    }

    const { top, left, width, height } =
      buttonRef.current.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme)
      })
    })

    try {
      await transition.ready
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      )
    } catch {
      // Fallback already applied inside transition callback
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          ref={buttonRef}
          type="button"
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className={cn(
            "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-card/80 text-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            className,
          )}
        >
          {mounted ? (
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="flex items-center justify-center text-amber-400"
                >
                  <Sun className="h-[18px] w-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="flex items-center justify-center text-primary"
                >
                  <Moon className="h-[18px] w-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          ) : (
            <Sun className="h-[18px] w-[18px] opacity-60" />
          )}
        </motion.button>
      </TooltipTrigger>
      <TooltipContent sideOffset={8}>
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </TooltipContent>
    </Tooltip>
  )
}
