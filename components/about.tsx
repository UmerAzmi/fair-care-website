"use client"

import Image from "next/image"
import { Heart, Shield, Users, ThumbsUp, CheckCircle2, MapPin } from "lucide-react"
import {
  FadeInView,
  NumberTicker,
  SpotlightCard,
} from "@/components/motion-primitives"
import { Badge } from "@/components/ui/badge"

const stats = [
  { icon: Heart, label: "Healthcare Products", value: 1000, suffix: "+" },
  { icon: Shield, label: "Genuine Quality", value: 100, suffix: "%" },
  { icon: Users, label: "Happy Customers", value: 5000, suffix: "+" },
  { icon: ThumbsUp, label: "Years of Service", value: 4, suffix: "+" },
]

const highlights = [
  "Temperature-controlled storage for sensitive medicines",
  "Transparent fair pricing on every prescription & OTC item",
  "Trusted by families across Bandivali & Jogeshwari West",
]

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="mb-14 text-center lg:mb-18">
          <Badge
            variant="secondary"
            className="mb-4 border border-accent/25 bg-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent"
          >
            About Fair Care
          </Badge>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Your Trusted Neighborhood{" "}
            <span className="text-primary">Health Partner</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Located in the heart of Municipal Market, Jogeshwari West, Fair Care
            has been serving the community with genuine medicines and attentive
            care.
          </p>
        </FadeInView>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Store Front Frame */}
          <FadeInView direction="left" className="lg:col-span-6">
            <div className="relative">
              <div className="group relative overflow-hidden rounded-3xl border border-border/80 bg-card p-2 shadow-xl shadow-foreground/[0.04]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/store-front.jpg"
                    alt="Fair Care Medical & General Store storefront at Municipal Market"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/75 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      Shop No. 1, Municipal Market
                    </div>
                    <span className="rounded-xl bg-primary px-3 py-1.5 font-mono text-xs font-semibold text-primary-foreground shadow-sm">
                      8 AM – 2 AM
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtle Decorative Accent */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-3xl bg-gradient-to-br from-primary/15 to-accent/15"
              />
            </div>
          </FadeInView>

          {/* Content & Animated Stats */}
          <FadeInView direction="right" delay={0.1} className="lg:col-span-6">
            <h3 className="mb-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Quality Care, Close to Home
            </h3>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              At Fair Care Medical & General Store, we believe access to
              authentic healthcare should be effortless and affordable. Our
              experienced team provides genuine medicines, clear guidance, and
              everyday essentials under one roof.
            </p>

            <ul className="mb-8 space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Animated Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <SpotlightCard key={stat.label} className="p-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-2xl font-extrabold tracking-tight text-foreground">
                        <NumberTicker value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-xs font-medium text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
