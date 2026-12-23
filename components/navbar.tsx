"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "motion/react"
import {
  Menu,
  X,
  Phone,
  Search,
  MessageCircle,
  MapPin,
  ChevronDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { NAV_LINKS, STORE_INFO, buildWhatsAppUrl } from "@/lib/store-info"
import { ThemeToggle } from "@/components/theme-toggle"
import { LiveStoreBadge } from "@/components/motion-primitives"
import { useInquiryModal } from "@/components/medicine-inquiry-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [activeHref, setActiveHref] = React.useState("#home")
  const { openInquiry } = useInquiryModal()

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollPos = window.scrollY + 140
      let current = "#home"
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href)
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          current = link.href
        }
      }
      setActiveHref(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border/80 bg-card/88 shadow-md shadow-foreground/[0.03] backdrop-blur-xl"
            : "border-b border-white/10 bg-slate-950/45 backdrop-blur-md",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-2 sm:gap-3 lg:h-[74px]">
            {/* Brand Logo */}
            <a
              href="#home"
              className="group flex min-w-0 shrink items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5"
            >
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-sm ring-1 ring-border/60 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                <Image
                  src="/images/fair-care-logo.png"
                  alt="Fair Care Logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <div className="min-w-0 leading-tight">
                <span
                  className={cn(
                    "block truncate text-sm font-extrabold tracking-tight sm:text-lg",
                    scrolled ? "text-primary" : "text-white",
                  )}
                >
                  FAIR CARE
                </span>
                <span
                  className={cn(
                    "block truncate text-[9px] font-semibold uppercase tracking-wider sm:text-[10px] sm:tracking-widest",
                    scrolled ? "text-muted-foreground" : "text-slate-300",
                  )}
                >
                  Medical & General Store
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className={cn(
                "hidden items-center gap-1 rounded-2xl p-1 lg:flex",
                scrolled
                  ? "border border-border/70 bg-secondary/60"
                  : "border border-white/15 bg-white/10 backdrop-blur-md",
              )}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? scrolled
                          ? "text-primary"
                          : "text-slate-950"
                        : scrolled
                          ? "text-muted-foreground hover:text-foreground"
                          : "text-slate-200 hover:text-white",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className={cn(
                          "absolute inset-0 -z-10 rounded-xl shadow-xs",
                          scrolled ? "bg-card" : "bg-white",
                        )}
                      />
                    )}
                    {link.label}
                  </a>
                )
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div className="hidden xl:block">
                <LiveStoreBadge
                  compact
                  className={
                    scrolled
                      ? undefined
                      : "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                  }
                />
              </div>

              <Button
                type="button"
                variant={scrolled ? "outline" : "secondary"}
                size="sm"
                onClick={() => openInquiry()}
                className={cn(
                  "hidden h-10 gap-1.5 rounded-xl px-3.5 text-xs font-semibold sm:inline-flex",
                  !scrolled &&
                    "border-white/20 bg-white/15 text-white hover:bg-white/25 hover:text-white",
                )}
              >
                <Search className="h-3.5 w-3.5" />
                Check Medicine
              </Button>

              {/* Quick Call button on narrow mobile */}
              <Button
                asChild
                size="icon"
                className="h-9 w-9 rounded-xl shadow-md shadow-primary/25 sm:hidden"
                aria-label="Call store"
              >
                <a href={`tel:${STORE_INFO.phoneRaw}`}>
                  <Phone className="h-4 w-4" />
                </a>
              </Button>

              {/* Quick Connect Dropdown (Tablet/Desktop) */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    className="hidden h-10 gap-1.5 rounded-xl px-3.5 text-xs font-semibold shadow-md shadow-primary/25 sm:inline-flex sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Connect</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-56 rounded-xl p-1.5"
                >
                  <DropdownMenuLabel className="text-xs text-muted-foreground">
                    Instant Store Support
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2.5">
                    <a href={`tel:${STORE_INFO.phoneRaw}`}>
                      <Phone className="h-4 w-4 text-primary" />
                      <div>
                        <p className="text-xs font-semibold">Call Pharmacist</p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {STORE_INFO.phoneDisplay}
                        </p>
                      </div>
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Fair Care, I would like to check medicine availability.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 text-accent" />
                      <div>
                        <p className="text-xs font-semibold">WhatsApp Rx</p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {STORE_INFO.whatsappDisplay}
                        </p>
                      </div>
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => openInquiry()}
                    className="cursor-pointer rounded-lg py-2.5"
                  >
                    <Search className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs font-semibold">Check Medicine</p>
                      <p className="text-[11px] text-muted-foreground">
                        Quick stock inquiry form
                      </p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2">
                    <a
                      href={STORE_INFO.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs font-medium">
                        Directions (Google Maps)
                      </span>
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <ThemeToggle
                className={cn(
                  "h-9 w-9 sm:h-10 sm:w-10",
                  !scrolled &&
                    "border-white/20 bg-white/15 text-white hover:bg-white/25",
                )}
              />

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors sm:h-10 sm:w-10 lg:hidden",
                  scrolled
                    ? "border-border bg-card text-foreground hover:bg-secondary"
                    : "border-white/20 bg-white/15 text-white hover:bg-white/25",
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              className="fixed top-0 right-0 z-50 flex h-full w-80 max-w-[85vw] flex-col border-l border-border bg-card shadow-2xl lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-border px-5">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/images/fair-care-logo.png"
                    alt="Fair Care Logo"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full bg-white object-contain p-0.5 ring-1 ring-border"
                  />
                  <span className="text-base font-bold text-primary">
                    FAIR CARE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-secondary"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-5 py-3">
                <LiveStoreBadge />
                <ThemeToggle className="h-9 w-9" />
              </div>

              <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-4">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeHref === link.href
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04 }}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-secondary",
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-primary" />
                      )}
                    </motion.a>
                  )
                })}

                <div className="mt-4 space-y-2.5 border-t border-border pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsOpen(false)
                      openInquiry()
                    }}
                    className="h-11 w-full justify-start gap-2.5 rounded-xl"
                  >
                    <Search className="h-4 w-4 text-primary" />
                    Check Medicine Stock
                  </Button>
                  <Button asChild className="h-11 w-full justify-start gap-2.5 rounded-xl">
                    <a href={`tel:${STORE_INFO.phoneRaw}`}>
                      <Phone className="h-4 w-4" />
                      Call: {STORE_INFO.phoneDisplay}
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="secondary"
                    className="h-11 w-full justify-start gap-2.5 rounded-xl bg-accent/15 text-accent hover:bg-accent/25"
                  >
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Fair Care, I would like to enquire about a medicine.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp: {STORE_INFO.whatsappDisplay}
                    </a>
                  </Button>
                </div>
              </nav>

              <div className="border-t border-border bg-secondary/30 p-4 text-center">
                <p className="text-xs font-medium text-muted-foreground">
                  {STORE_INFO.shortLocation} · {STORE_INFO.hours12h}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
