"use client"

import * as React from "react"
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  useMotionValue,
  useMotionTemplate,
  animate,
} from "motion/react"
import { cn } from "@/lib/utils"
import { getStoreOpenStatus, type StoreOpenStatus } from "@/lib/store-info"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/**
 * Top hairline reading/scroll progress bar using Motion spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-sky-400 to-accent"
      style={{ scaleX }}
    />
  )
}

/**
 * Reusable viewport reveal wrapper with subtle vertical rise and blur-clear.
 */
export function FadeInView({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
}) {
  const offsets = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { y: 0, x: -28 },
    right: { y: 0, x: 28 },
    none: { y: 0, x: 0 },
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Animated number counter (Magic UI NumberTicker style) triggered in view.
 */
export function NumberTicker({
  value,
  suffix = "",
  className,
}: {
  value: number
  suffix?: string
  className?: string
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const [displayValue, setDisplayValue] = React.useState(0)

  React.useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplayValue(Math.round(latest))
      },
    })
    return () => controls.stop()
  }, [isInView, value])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {displayValue.toLocaleString("en-IN")}
      {suffix}
    </span>
  )
}

/**
 * Magic-UI / 21st.dev style interactive cursor spotlight card.
 */
export function SpotlightCard({
  children,
  className,
  contentClassName,
  spotlightColor = "rgba(2, 132, 199, 0.14)",
}: {
  children: React.ReactNode
  className?: string
  contentClassName?: string
  spotlightColor?: string
}) {
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - left)
    mouseY.set(e.clientY - top)
  }

  function handleMouseLeave() {
    mouseX.set(-300)
    mouseY.set(-300)
  }

  const background = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground shadow-sm transition-shadow duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5",
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className={cn("relative z-10 h-full", contentClassName)}>
        {children}
      </div>
    </motion.div>
  )
}

/**
 * Live IST store availability status pill with Tooltip.
 */
export function LiveStoreBadge({
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  const [status, setStatus] = React.useState<StoreOpenStatus>({
    isOpen: true,
    label: "Open Daily · 8 AM – 2 AM",
    detail: "Open daily 8:00 AM – 2:00 AM IST",
  })

  React.useEffect(() => {
    setStatus(getStoreOpenStatus())
    const interval = setInterval(() => {
      setStatus(getStoreOpenStatus())
    }, 60_000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "inline-flex cursor-default items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
            status.isOpen
              ? "border-accent/30 bg-accent/10 text-accent dark:border-accent/40 dark:bg-accent/15"
              : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
            className,
          )}
        >
          <span className="relative flex h-2 w-2">
            {status.isOpen && (
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
            )}
            <span
              className={cn(
                "relative inline-flex h-2 w-2 rounded-full",
                status.isOpen ? "bg-accent" : "bg-amber-500",
              )}
            />
          </span>
          <span>{compact ? (status.isOpen ? "Open Now" : "Closed") : status.label}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent sideOffset={6}>
        <p className="font-medium">{status.detail}</p>
      </TooltipContent>
    </Tooltip>
  )
}
