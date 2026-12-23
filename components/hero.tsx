"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import {
  Phone,
  MapPin,
  Clock,
  Search,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  MessageCircle,
} from "lucide-react"
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/store-info"
import { LiveStoreBadge } from "@/components/motion-primitives"
import { useInquiryModal } from "@/components/medicine-inquiry-dialog"
import { Button } from "@/components/ui/button"

const QUICK_CHIPS = [
  { label: "Prescription Rx", query: "Prescription Medicine: " },
  { label: "Fever & Pain Relief", query: "Dolo 650 / Fever Relief" },
  { label: "Baby Care", query: "Baby Diapers / Infant Formula" },
  { label: "Vitamins", query: "Daily Multivitamins" },
]

export function Hero() {
  const heroRef = React.useRef<HTMLElement>(null)
  const [quickQuery, setQuickQuery] = React.useState("")
  const { openInquiry } = useInquiryModal()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25])

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault()
    openInquiry({ medicine: quickQuery.trim() })
  }

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-slate-950 pt-20 pb-24 lg:min-h-screen lg:pt-24 lg:pb-28"
    >
      {/* Parallax Background Photo */}
      <motion.div
        style={{ y: imageY }}
        className="pointer-events-none absolute inset-0 scale-105"
      >
        <Image
          src="/images/hero.png"
          alt="Fair Care Medical Store interior"
          fill
          className="object-cover object-center opacity-55"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/82 to-sky-950/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,197,94,0.14),transparent_50%)]" />
      </motion.div>

      {/* Main Container */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex flex-wrap items-center gap-2.5"
            >
              <LiveStoreBadge className="border-emerald-400/35 bg-emerald-500/15 text-emerald-300 backdrop-blur-md" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                100% Genuine Medicines
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mb-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Fair Care{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                Medical & General Store
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mb-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Your trusted neighborhood pharmacy in{" "}
              <span className="font-semibold text-white">
                Municipal Market, Jogeshwari West
              </span>
              . Prescription medicines, wellness supplements, baby care, and
              daily essentials—with pharmacist guidance until{" "}
              <span className="font-mono font-semibold text-emerald-300">
                2:00 AM
              </span>{" "}
              every night.
            </motion.p>

            {/* Quick Medicine Availability Search */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              onSubmit={handleQuickSearch}
              className="mb-5 max-w-xl"
            >
              <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-xl sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-300" />
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder="Search medicine, supplement, or baby care item..."
                    aria-label="Check medicine availability"
                    className="h-11 w-full rounded-xl bg-transparent pr-3 pl-10 text-sm text-white placeholder:text-slate-300/80 focus:outline-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="h-11 shrink-0 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 px-5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:from-sky-400 hover:to-sky-500"
                >
                  Check Stock
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-400">
                  Popular:
                </span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => openInquiry({ medicine: chip.query })}
                    className="rounded-lg border border-white/15 bg-white/8 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-sky-500/20 hover:text-white"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </motion.form>

            {/* Primary CTAs & Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Button
                asChild
                size="lg"
                className="h-12 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/30 transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <a href={`tel:${STORE_INFO.phoneRaw}`}>
                  <Phone className="h-4 w-4" />
                  Call: {STORE_INFO.phoneDisplay}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-white/20 hover:text-white"
              >
                <a
                  href={buildWhatsAppUrl(
                    "Hi Fair Care, I would like to share my prescription / check medicine availability.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  WhatsApp Prescription
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span>Municipal Market, Jogeshwari (W)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-400" />
                <span className="font-mono">{STORE_INFO.hours12h}</span>
                <span>· Every Day</span>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Card Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-transparent to-emerald-500/25 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/75 p-4 shadow-2xl backdrop-blur-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/medicines.jpg"
                    alt="Well-stocked pharmacy shelves at Fair Care Medical Store"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        <Sparkles className="h-3 w-3" />
                        Verified Stock
                      </span>
                      <p className="text-sm font-bold text-white">
                        1,000+ Healthcare & Daily Essentials
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mini Interactive Action Footer */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Late Night Pharmacy
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-white">
                      Till 2:00 AM
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-400">
                      Open all 7 days
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openInquiry()}
                    className="group rounded-2xl border border-sky-400/30 bg-sky-500/15 p-3.5 text-left transition-colors hover:bg-sky-500/25"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-wider text-sky-300">
                      WhatsApp Rx
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-bold text-white">
                      Check Stock
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Fast response
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Smooth Bottom Wave into Theme Background */}
      <div className="pointer-events-none absolute -bottom-px left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-12 w-full sm:h-16 lg:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80h1440V36c-260 32-520 42-780 30S220 18 0 42v38z"
            fill="var(--background)"
          />
        </svg>
      </div>
    </section>
  )
}
