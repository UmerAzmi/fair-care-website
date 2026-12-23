export const STORE_INFO = {
  name: "Fair Care",
  fullName: "Fair Care Medical & General Store",
  tagline: "Trusted Neighborhood Pharmacy",
  phoneRaw: "9321660774",
  phoneDisplay: "93216 60774",
  whatsappRaw: "917977020402",
  whatsappDisplay: "79770 20402",
  whatsappBaseUrl: "https://wa.me/917977020402",
  addressLines: [
    "Shop No. 1, Municipal Market,",
    "Captain Sawant Marg,",
    "Village Bandivali,",
    "Jogeshwari (W), Mumbai - 400102",
  ],
  addressFull:
    "Shop No. 1, Municipal Market, Captain Sawant Marg, Village Bandivali, Jogeshwari (W), Mumbai - 400102",
  shortLocation: "Jogeshwari West, Mumbai",
  mapsLink: "https://maps.app.goo.gl/f1BBPFZdFPca1KY27",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Fair+Care+Medical+%26+General+Store+Municipal+Market+Bandivali+Jogeshwari+West+Mumbai+400102&output=embed",
  hours12h: "8:00 AM – 2:00 AM",
  hours24h: "08:00 – 02:00 (Next Day)",
  daysOpen: "Open Daily (Mon – Sun)",
} as const

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return STORE_INFO.whatsappBaseUrl
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

export interface StoreOpenStatus {
  isOpen: boolean
  label: string
  detail: string
}

/**
 * Store operates daily from 8:00 AM to 2:00 AM IST (Asia/Kolkata).
 * Closed window is strictly 02:00 to 07:59 IST.
 */
export function getStoreOpenStatus(now: Date = new Date()): StoreOpenStatus {
  const istParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now)

  const hourPart = istParts.find((p) => p.type === "hour")?.value ?? "12"
  const minutePart = istParts.find((p) => p.type === "minute")?.value ?? "0"
  const hour = Number(hourPart) % 24
  const minute = Number(minutePart)

  const isClosed = hour >= 2 && hour < 8
  if (isClosed) {
    return {
      isOpen: false,
      label: "Opens at 8:00 AM",
      detail: "Closed for late-night rest (2:00 AM – 8:00 AM IST)",
    }
  }

  if (hour >= 0 && hour < 2) {
    const minsLeft = (2 - hour) * 60 - minute
    return {
      isOpen: true,
      label: "Open Late Night",
      detail: `Open until 2:00 AM (${minsLeft}m remaining)`,
    }
  }

  return {
    isOpen: true,
    label: "Open Now · Until 2 AM",
    detail: "Open daily 8:00 AM – 2:00 AM IST",
  }
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const

export const INQUIRY_CATEGORIES = [
  "Prescription Medicine",
  "OTC / Common Ailment",
  "Baby Care & Nutrition",
  "Vitamins & Supplements",
  "Personal & Skin Care",
  "General Store & Essentials",
] as const

export const STORE_FAQS = [
  {
    q: "How do I check if a medicine is in stock before visiting?",
    a: "Tap 'Check Medicine' or message us on WhatsApp (79770 20402) with the medicine name or a clear photo of your prescription. Our team confirms availability right away.",
  },
  {
    q: "What are your daily store hours?",
    a: "Fair Care Medical & General Store is open every single day of the week—including Sundays and public holidays—from 8:00 AM until 2:00 AM late at night.",
  },
  {
    q: "Do I need a valid doctor's prescription for prescription medicines?",
    a: "Yes. In accordance with pharmacy regulations and patient safety standards, Schedule H / prescription-only medicines are dispensed against a valid prescription.",
  },
  {
    q: "Do you carry baby care, wellness supplements, and daily general items?",
    a: "Yes! Beyond prescription and OTC medicines, we stock infant formula, diapers, multivitamins, protein powders, skincare, oral care, and everyday household essentials.",
  },
] as const
