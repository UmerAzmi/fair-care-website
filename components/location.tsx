"use client"

import * as React from "react"
import {
  MapPin,
  Clock,
  Navigation,
  Copy,
  Check,
  Phone,
  MapPinOff,
} from "lucide-react"
import { toast } from "sonner"
import { STORE_INFO } from "@/lib/store-info"
import {
  FadeInView,
  LiveStoreBadge,
  SpotlightCard,
} from "@/components/motion-primitives"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function Location() {
  const [mapLoaded, setMapLoaded] = React.useState(false)
  const [mapError, setMapError] = React.useState(false)
  const [copiedAddress, setCopiedAddress] = React.useState(false)
  const [use24Hour, setUse24Hour] = React.useState(false)

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.addressFull)
      setCopiedAddress(true)
      toast.success("Store address copied!", {
        description: "Paste into Google Maps, Ola, or Uber.",
      })
      setTimeout(() => setCopiedAddress(false), 2000)
    } catch {
      toast.error("Unable to copy address")
    }
  }

  return (
    <section id="location" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="mb-14 text-center">
          <Badge
            variant="secondary"
            className="mb-4 border border-accent/25 bg-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent"
          >
            Find Us
          </Badge>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Visit Our Store
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Conveniently located in Municipal Market, Jogeshwari West. Easy to
            find and open late every night to serve you.
          </p>
        </FadeInView>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Map Frame with Skeleton Loading State */}
          <FadeInView direction="left" className="lg:col-span-7">
            <div className="relative h-[380px] overflow-hidden rounded-3xl border border-border/80 bg-card shadow-xl shadow-foreground/[0.04] lg:h-full lg:min-h-[470px]">
              {!mapLoaded && !mapError && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-card p-6">
                  <Skeleton className="h-full w-full rounded-2xl" />
                  <div className="absolute flex flex-col items-center gap-2 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <MapPin className="h-6 w-6 animate-bounce" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      Loading Google Maps...
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Municipal Market, Jogeshwari West
                    </p>
                  </div>
                </div>
              )}

              {mapError ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                    <MapPinOff className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    Map preview unavailable
                  </h3>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Unable to load the interactive map embed right now. Open
                    directions directly in Google Maps below.
                  </p>
                  <Button asChild className="mt-2 rounded-xl">
                    <a
                      href={STORE_INFO.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="h-4 w-4" />
                      Open Google Maps
                    </a>
                  </Button>
                </div>
              ) : (
                <iframe
                  src={STORE_INFO.mapsEmbedUrl}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Fair Care Medical Store Location"
                  onLoad={() => setMapLoaded(true)}
                  onError={() => setMapError(true)}
                  className="h-full w-full dark:brightness-90 dark:contrast-110"
                />
              )}

              {/* Floating Quick Map Pill */}
              <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-20 hidden sm:flex sm:justify-between sm:items-center">
                <div className="pointer-events-auto inline-flex items-center gap-2 rounded-2xl border border-border/80 bg-card/92 px-4 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Shop No. 1, Municipal Market
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={handleCopyAddress}
                  className="pointer-events-auto h-9 gap-1.5 rounded-xl border border-border/80 bg-card/92 px-3 text-xs font-semibold shadow-lg backdrop-blur-md hover:bg-card"
                >
                  {copiedAddress ? (
                    <Check className="h-3.5 w-3.5 text-accent" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-primary" />
                  )}
                  {copiedAddress ? "Copied" : "Copy Address"}
                </Button>
              </div>
            </div>
          </FadeInView>

          {/* Info Cards */}
          <FadeInView
            direction="right"
            delay={0.08}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Address Card */}
            <SpotlightCard className="p-6">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      Store Address
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Bandivali, Jogeshwari West
                    </p>
                  </div>
                </div>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      onClick={handleCopyAddress}
                      aria-label="Copy store address"
                      className="rounded-xl"
                    >
                      {copiedAddress ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {copiedAddress ? "Copied!" : "Copy full address"}
                  </TooltipContent>
                </Tooltip>
              </div>

              <address className="not-italic leading-relaxed text-sm text-muted-foreground">
                {STORE_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </SpotlightCard>

            {/* Hours Card with Live Status & Format Toggle */}
            <SpotlightCard className="p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      Store Hours
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {STORE_INFO.daysOpen}
                    </p>
                  </div>
                </div>
                <LiveStoreBadge compact />
              </div>

              <div className="space-y-2.5 rounded-2xl border border-border/70 bg-secondary/45 p-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">Monday – Sunday</span>
                  <span className="font-mono font-bold text-foreground">
                    {use24Hour ? STORE_INFO.hours24h : STORE_INFO.hours12h}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-xs">
                  <span className="font-medium text-accent">
                    Late-night emergency window
                  </span>
                  <span className="font-mono text-muted-foreground">
                    {use24Hour ? "22:00 – 02:00" : "10:00 PM – 2:00 AM"}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <Label
                  htmlFor="time-format-switch"
                  className="cursor-pointer text-xs font-medium text-muted-foreground"
                >
                  24-hour clock format
                </Label>
                <Switch
                  id="time-format-switch"
                  checked={use24Hour}
                  onCheckedChange={setUse24Hour}
                />
              </div>
            </SpotlightCard>

            {/* Directions & Call CTAs */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-2xl shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
              >
                <a
                  href={STORE_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-2xl transition-transform hover:-translate-y-0.5"
              >
                <a href={`tel:${STORE_INFO.phoneRaw}`}>
                  <Phone className="h-4 w-4 text-primary" />
                  Call {STORE_INFO.phoneDisplay}
                </a>
              </Button>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
