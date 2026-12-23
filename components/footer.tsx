"use client"

import Image from "next/image"
import { Phone, MapPin, MessageCircle, ArrowUp, Clock } from "lucide-react"
import { NAV_LINKS, STORE_INFO, buildWhatsAppUrl } from "@/lib/store-info"
import { LiveStoreBadge } from "@/components/motion-primitives"
import { Button } from "@/components/ui/button"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-0.5 shadow-xs ring-1 ring-border">
                <Image
                  src="/images/fair-care-logo.png"
                  alt="Fair Care Logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-left">
                <span className="block text-base font-extrabold tracking-tight text-primary">
                  FAIR CARE
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Medical & General Store
                </span>
              </div>
            </div>
            <p className="mb-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your trusted neighborhood pharmacy providing genuine medicines,
              healthcare essentials, and personal care with fair pricing.
            </p>
            <LiveStoreBadge />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Contact & Hours
            </h4>
            <div className="flex flex-col items-center gap-3 md:items-start">
              <a
                href={`tel:${STORE_INFO.phoneRaw}`}
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-mono">{STORE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Fair Care, I have a medicine enquiry.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <MessageCircle className="h-4 w-4 text-accent" />
                <span className="font-mono">{STORE_INFO.whatsappDisplay}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-mono">{STORE_INFO.hours12h}</span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-foreground">
              Store Location
            </h4>
            <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground md:flex-row md:items-start">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="leading-relaxed">
                {STORE_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:pr-20">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {STORE_INFO.fullName}. All rights
            reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">
              Jogeshwari West, Mumbai - 400102
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="h-8 gap-1.5 rounded-xl px-3 text-xs"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
