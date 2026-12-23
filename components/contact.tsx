"use client"

import * as React from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "motion/react"
import {
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  Camera,
  RotateCcw,
} from "lucide-react"
import { toast } from "sonner"
import {
  INQUIRY_CATEGORIES,
  STORE_INFO,
  buildWhatsAppUrl,
} from "@/lib/store-info"
import { FadeInView, SpotlightCard } from "@/components/motion-primitives"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^[+\d\s()-]{8,15}$/.test(val),
      "Please enter a valid phone number.",
    ),
  category: z.string().min(1, "Please select an inquiry type."),
  hasPrescription: z.boolean(),
  message: z
    .string()
    .trim()
    .min(8, "Please describe the medicine or question (at least 8 characters).")
    .max(500, "Message must be 500 characters or fewer."),
})

type ContactFormValues = z.infer<typeof contactSchema>

const MESSAGE_TEMPLATES = [
  "Is this medicine currently in stock?",
  "Need home/store pickup timing info",
  "Looking for baby care / supplements",
]

export function Contact() {
  const [submittedData, setSubmittedData] = React.useState<{
    summary: string
    whatsappUrl: string
  } | null>(null)
  const [copiedField, setCopiedField] = React.useState<"phone" | "wa" | null>(
    null,
  )

  const {
    register,
    control,
    watch,
    setValue,
    getValues,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      category: INQUIRY_CATEGORIES[0],
      hasPrescription: false,
      message: "",
    },
  })

  const messageValue = watch("message") || ""

  const copyNumber = async (
    e: React.MouseEvent,
    value: string,
    which: "phone" | "wa",
    label: string,
  ) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(which)
      toast.success(`${label} copied`, { description: value })
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      toast.error("Could not copy number")
    }
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const parsed = contactSchema.safeParse(getValues())
    if (!parsed.success) {
      void trigger()
      onInvalid()
      return
    }

    const data = parsed.data
    const lines = [
      `Hi, I'm ${data.name}.`,
      data.phone ? `Phone: ${data.phone}` : null,
      `Category: ${data.category}`,
      `Prescription ready: ${data.hasPrescription ? "Yes (will attach photo)" : "No"}`,
      `Message: ${data.message}`,
    ].filter(Boolean)

    const summary = lines.join("\n")
    const whatsappUrl = buildWhatsAppUrl(summary)

    // Synchronous call inside native submit event preserves user activation across all browsers
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")

    setSubmittedData({ summary, whatsappUrl })
    toast.success("Opening WhatsApp chat", {
      description: "Tap Send inside WhatsApp to deliver your inquiry.",
    })
  }

  const onInvalid = () => {
    toast.error("Please check the highlighted fields", {
      description: "Fill in your name and message before sending.",
    })
  }

  const handleReset = () => {
    setSubmittedData(null)
    reset()
  }

  return (
    <section
      id="contact"
      className="bg-medical-grid relative border-t border-border/60 bg-secondary/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInView className="mb-14 text-center">
          <Badge
            variant="secondary"
            className="mb-4 border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            Get in Touch
          </Badge>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Contact & Medicine Inquiry
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Have a question about medicine availability or need pharmacist
            guidance? Reach out directly via call or WhatsApp.
          </p>
        </FadeInView>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <FadeInView
            direction="left"
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Phone Card */}
            <SpotlightCard className="p-5">
              <a
                href={`tel:${STORE_INFO.phoneRaw}`}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      Call Pharmacist
                    </h3>
                    <p className="font-mono text-sm font-semibold text-muted-foreground">
                      {STORE_INFO.phoneDisplay}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-primary">
                      Tap to call directly
                    </p>
                  </div>
                </div>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(e) =>
                        copyNumber(
                          e,
                          STORE_INFO.phoneRaw,
                          "phone",
                          "Phone number",
                        )
                      }
                      aria-label="Copy phone number"
                      className="rounded-xl"
                    >
                      {copiedField === "phone" ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <Copy className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copy phone number</TooltipContent>
                </Tooltip>
              </a>
            </SpotlightCard>

            {/* WhatsApp Card */}
            <SpotlightCard
              spotlightColor="rgba(22, 163, 74, 0.14)"
              className="p-5"
            >
              <a
                href={buildWhatsAppUrl(
                  "Hello Fair Care, I would like to check medicine availability.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      WhatsApp Store
                    </h3>
                    <p className="font-mono text-sm font-semibold text-muted-foreground">
                      {STORE_INFO.whatsappDisplay}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-accent">
                      Tap to share prescription photo
                    </p>
                  </div>
                </div>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(e) =>
                        copyNumber(
                          e,
                          STORE_INFO.whatsappDisplay,
                          "wa",
                          "WhatsApp number",
                        )
                      }
                      aria-label="Copy WhatsApp number"
                      className="rounded-xl"
                    >
                      {copiedField === "wa" ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <Copy className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copy WhatsApp number</TooltipContent>
                </Tooltip>
              </a>
            </SpotlightCard>

            {/* Prescription Quick Tip Card */}
            <div className="rounded-2xl border border-border/80 bg-card/90 p-6 shadow-xs">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Camera className="h-4 w-4" />
                </div>
                <h4 className="font-bold text-foreground">
                  Quick Prescription Check
                </h4>
              </div>
              <ol className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-[11px] font-bold text-primary">
                    1
                  </span>
                  <span>
                    Fill in your inquiry here or tap WhatsApp directly.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-[11px] font-bold text-primary">
                    2
                  </span>
                  <span>
                    Attach a clear photo of your doctor&apos;s prescription.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-[11px] font-bold text-primary">
                    3
                  </span>
                  <span>
                    Get instant stock confirmation before you visit the store.
                  </span>
                </li>
              </ol>
            </div>
          </FadeInView>

          {/* Right Column: Validated WhatsApp Dispatch Form */}
          <FadeInView direction="right" delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-xl shadow-foreground/[0.03] sm:p-8">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    Send us a Message
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    We&apos;ll prepare your WhatsApp inquiry with all details
                    pre-filled.
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="border-accent/30 bg-accent/10 text-xs font-medium text-accent"
                >
                  Fast Reply
                </Badge>
              </div>

              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col items-center rounded-2xl border border-accent/25 bg-accent/5 px-6 py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 18,
                      }}
                      className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent"
                    >
                      <CheckCircle2 className="h-9 w-9" />
                    </motion.div>
                    <h4 className="mb-1.5 text-xl font-bold text-foreground">
                      Message Ready on WhatsApp!
                    </h4>
                    <p className="mb-5 max-w-md text-sm text-muted-foreground">
                      WhatsApp opened with your inquiry pre-filled—press{" "}
                      <span className="font-semibold text-foreground">Send</span>{" "}
                      inside WhatsApp to finish. If a popup was blocked, use the
                      button below.
                    </p>

                    <div className="mb-6 w-full max-w-md rounded-xl border border-border bg-card p-3.5 text-left font-mono text-xs whitespace-pre-wrap text-muted-foreground">
                      {submittedData.summary}
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                      <Button asChild className="rounded-xl">
                        <a
                          href={submittedData.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Open WhatsApp Chat
                        </a>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="rounded-xl"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Send Another Message
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    noValidate
                    onSubmit={handleFormSubmit}
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">
                          Your Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          type="text"
                          placeholder="Enter your full name"
                          aria-invalid={!!errors.name}
                          className="h-11 rounded-xl"
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone">
                          Phone Number (Optional)
                        </Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          placeholder="e.g. 98200 12345"
                          aria-invalid={!!errors.phone}
                          className="h-11 rounded-xl font-mono"
                          {...register("phone")}
                        />
                        {errors.phone && (
                          <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-category">Inquiry Type</Label>
                        <Controller
                          control={control}
                          name="category"
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger
                                id="contact-category"
                                className="h-11 w-full rounded-xl"
                              >
                                <SelectValue placeholder="Choose a category" />
                              </SelectTrigger>
                              <SelectContent>
                                {INQUIRY_CATEGORIES.map((cat) => (
                                  <SelectItem key={cat} value={cat}>
                                    {cat}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                      </div>

                      <div className="flex h-11 items-center justify-between rounded-xl border border-input bg-secondary/40 px-3.5">
                        <Label
                          htmlFor="contact-rx-switch"
                          className="cursor-pointer text-xs font-medium text-foreground"
                        >
                          I have a prescription photo
                        </Label>
                        <Controller
                          control={control}
                          name="hasPrescription"
                          render={({ field }) => (
                            <Switch
                              id="contact-rx-switch"
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          )}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="contact-message">
                          Your Message{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {messageValue.length}/500
                        </span>
                      </div>
                      <Textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Ask about medicine availability, dosage strengths, baby care, or store timings..."
                        aria-invalid={!!errors.message}
                        className="min-h-28 resize-none rounded-xl"
                        {...register("message")}
                      />

                      {/* Quick message helper chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {MESSAGE_TEMPLATES.map((tpl) => (
                          <button
                            key={tpl}
                            type="button"
                            onClick={() =>
                              setValue("message", tpl, { shouldValidate: true })
                            }
                            className="rounded-lg border border-border bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                          >
                            {tpl}
                          </button>
                        ))}
                      </div>

                      {errors.message && (
                        <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="h-12 w-full rounded-xl text-sm font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Preparing WhatsApp Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send via WhatsApp
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
