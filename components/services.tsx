"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  Pill,
  Stethoscope,
  Baby,
  HeartPulse,
  ShoppingBag,
  Droplets,
  ArrowUpRight,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { STORE_FAQS } from "@/lib/store-info"
import { FadeInView, SpotlightCard } from "@/components/motion-primitives"
import { useInquiryModal } from "@/components/medicine-inquiry-dialog"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type ServiceGroup = "All" | "Medicines" | "Family & Care" | "Essentials"

const GROUPS: ServiceGroup[] = [
  "All",
  "Medicines",
  "Family & Care",
  "Essentials",
]

const services = [
  {
    icon: Pill,
    title: "Prescription Medicines",
    inquiryCategory: "Prescription Medicine",
    group: "Medicines" as const,
    description:
      "All major prescription medicines available from trusted pharmaceutical brands with proper cold-chain and shelf storage.",
    tags: ["Tablets", "Syrups", "Chronic Care"],
  },
  {
    icon: Stethoscope,
    title: "OTC Medicines",
    inquiryCategory: "OTC / Common Ailment",
    group: "Medicines" as const,
    description:
      "Over-the-counter remedies for common ailments like fever, cold, headache, acidity, and first-aid needs.",
    tags: ["Pain Relief", "Cold & Flu", "First Aid"],
  },
  {
    icon: Baby,
    title: "Baby Care Products",
    inquiryCategory: "Baby Care & Nutrition",
    group: "Family & Care" as const,
    description:
      "Complete range of gentle baby essentials including diapers, infant formula, baby lotions, wipes, and drops.",
    tags: ["Diapers", "Baby Food", "Gentle Care"],
  },
  {
    icon: HeartPulse,
    title: "Health Supplements",
    inquiryCategory: "Vitamins & Supplements",
    group: "Family & Care" as const,
    description:
      "Vitamins, minerals, protein supplements, immunity boosters, and health tonics to support everyday wellness.",
    tags: ["Multivitamins", "Protein", "Immunity"],
  },
  {
    icon: ShoppingBag,
    title: "General Store Items",
    inquiryCategory: "General Store & Essentials",
    group: "Essentials" as const,
    description:
      "Daily household necessities, sanitizers, tissues, and convenience store items—all under one roof.",
    tags: ["Daily Needs", "Hygiene", "Household"],
  },
  {
    icon: Droplets,
    title: "Personal Care",
    inquiryCategory: "Personal & Skin Care",
    group: "Essentials" as const,
    description:
      "Dermatologist-recommended skincare, haircare, oral hygiene, and personal grooming products from leading brands.",
    tags: ["Skincare", "Haircare", "Oral Care"],
  },
]

export function Services() {
  const [selectedGroup, setSelectedGroup] = React.useState<ServiceGroup>("All")
  const { openInquiry } = useInquiryModal()

  const filteredServices =
    selectedGroup === "All"
      ? services
      : services.filter((s) => s.group === selectedGroup)

  return (
    <section
      id="services"
      className="bg-medical-grid relative border-y border-border/60 bg-secondary/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="mb-10 text-center">
          <Badge
            variant="secondary"
            className="mb-4 border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            What We Offer
          </Badge>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Our Products & Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Everything your family needs for health, recovery, and daily
            essentials—available at fair prices.
          </p>
        </FadeInView>

        {/* Animated Filter Pills */}
        <FadeInView delay={0.08} className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter product categories"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-border/80 bg-card/90 p-1.5 shadow-xs backdrop-blur-sm"
          >
            {GROUPS.map((group) => {
              const active = selectedGroup === group
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group)}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="services-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{group}</span>
                </button>
              )
            })}
          </div>
        </FadeInView>

        {/* Services Spotlight Grid */}
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <SpotlightCard
                  className="h-full p-6"
                  contentClassName="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="rounded-lg text-[11px] font-medium"
                      >
                        {service.group}
                      </Badge>
                    </div>

                    <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground">
                      {service.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>

                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border/70 bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({ category: service.inquiryCategory })
                    }
                    className="inline-flex w-full items-center justify-between rounded-xl border border-border/80 bg-secondary/50 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
                  >
                    <span>Check Availability</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Store FAQ Accordion */}
        <FadeInView delay={0.12} className="mx-auto mt-16 max-w-3xl">
          <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Frequently Asked Questions
                </h3>
                <p className="text-xs text-muted-foreground">
                  Quick answers on timings, prescriptions, and stock checks
                </p>
              </div>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {STORE_FAQS.map((faq, idx) => (
                <AccordionItem key={faq.q} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline hover:text-primary sm:text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeInView>
      </div>
    </section>
  )
}
