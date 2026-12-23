"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  Search,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
  Copy,
  Check,
  Sparkles,
  FileText,
} from "lucide-react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  INQUIRY_CATEGORIES,
  STORE_INFO,
  buildWhatsAppUrl,
} from "@/lib/store-info"

interface OpenInquiryOptions {
  medicine?: string
  category?: string
}

interface InquiryModalContextValue {
  openInquiry: (opts?: OpenInquiryOptions) => void
}

const InquiryModalContext = React.createContext<InquiryModalContextValue>({
  openInquiry: () => {},
})

export function useInquiryModal() {
  return React.useContext(InquiryModalContext)
}

const QUICK_SUGGESTIONS = [
  "Dolo 650 / Fever",
  "BP & Sugar Medicines",
  "Baby Diapers & Formula",
  "Multivitamins",
  "First Aid Kit",
]

export function InquiryModalProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const [customerName, setCustomerName] = React.useState("")
  const [category, setCategory] = React.useState<string>(INQUIRY_CATEGORIES[0])
  const [medicineQuery, setMedicineQuery] = React.useState("")
  const [hasPrescription, setHasPrescription] = React.useState(true)
  const [isUrgent, setIsUrgent] = React.useState(false)
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle")
  const [errorMsg, setErrorMsg] = React.useState("")
  const [copied, setCopied] = React.useState(false)
  const [generatedUrl, setGeneratedUrl] = React.useState("")

  const openInquiry = React.useCallback((opts?: OpenInquiryOptions) => {
    if (opts?.medicine !== undefined) setMedicineQuery(opts.medicine)
    if (opts?.category) setCategory(opts.category)
    setStatus("idle")
    setErrorMsg("")
    setOpen(true)
  }, [])

  const composeMessage = () => {
    const lines = [
      `Hello Fair Care Medical & General Store,`,
      customerName.trim() ? `Name: ${customerName.trim()}` : null,
      `Category: ${category}`,
      `Item / Medicine: ${medicineQuery.trim()}`,
      `Prescription ready to share: ${hasPrescription ? "Yes" : "No"}`,
      isUrgent ? `Priority: Urgent / Needed today` : null,
      `Could you please confirm availability and price?`,
    ].filter(Boolean)
    return lines.join("\n")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!medicineQuery.trim()) {
      setStatus("error")
      setErrorMsg("Please enter a medicine or product name to check stock.")
      return
    }
    setErrorMsg("")

    const url = buildWhatsAppUrl(composeMessage())
    setGeneratedUrl(url)

    // Open synchronously in the user-gesture handler to avoid popup blockers
    window.open(url, "_blank", "noopener,noreferrer")
    setStatus("success")
    toast.success("WhatsApp inquiry prepared", {
      description: "Press Send inside WhatsApp to deliver your message.",
    })
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composeMessage())
      setCopied(true)
      toast.success("Inquiry text copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Could not copy text")
    }
  }

  const resetForm = () => {
    setStatus("idle")
    setErrorMsg("")
    setMedicineQuery("")
  }

  return (
    <InquiryModalContext.Provider value={{ openInquiry }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg overflow-hidden border-border/80 bg-card p-0 shadow-2xl sm:rounded-2xl">
          <div className="border-b border-border/70 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 px-6 py-5">
            <DialogHeader>
              <div className="mb-2 flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className="border border-primary/20 bg-primary/10 text-primary"
                >
                  <Sparkles className="mr-1 h-3 w-3" />
                  Instant Stock Check
                </Badge>
                <Badge variant="outline" className="text-xs">
                  WhatsApp: {STORE_INFO.whatsappDisplay}
                </Badge>
              </div>
              <DialogTitle className="text-xl font-bold tracking-tight text-foreground">
                Check Medicine & Product Availability
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Send your requirement directly to our pharmacist at Municipal
                Market, Jogeshwari West.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex flex-col items-center py-6 text-center"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h4 className="mb-1.5 text-lg font-bold text-foreground">
                    Inquiry Ready on WhatsApp!
                  </h4>
                  <p className="mb-5 max-w-sm text-sm text-muted-foreground">
                    WhatsApp opened with your medicine query pre-filled. Press{" "}
                    <span className="font-semibold text-foreground">Send</span>{" "}
                    in WhatsApp (and attach a prescription photo if needed).
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button asChild className="rounded-xl">
                      <a
                        href={generatedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Send className="h-4 w-4" />
                        Open WhatsApp Again
                      </a>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCopy}
                      className="rounded-xl"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-accent" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied ? "Copied" : "Copy Text"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={resetForm}
                      className="rounded-xl"
                    >
                      Check Another
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="modal-name">Your Name (Optional)</Label>
                      <Input
                        id="modal-name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="h-11 rounded-xl"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="modal-category">Category</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger
                          id="modal-category"
                          className="h-11 w-full rounded-xl"
                        >
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {INQUIRY_CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="modal-medicine">
                      Medicine / Product Name & Quantity{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-muted-foreground" />
                      <Textarea
                        id="modal-medicine"
                        value={medicineQuery}
                        onChange={(e) => {
                          setMedicineQuery(e.target.value)
                          if (status === "error") {
                            setStatus("idle")
                            setErrorMsg("")
                          }
                        }}
                        rows={3}
                        placeholder="e.g. Crocin 650 (1 strip), Vitamin D3 capsules, Baby diapers size M..."
                        className="min-h-22 resize-none rounded-xl pl-10 pt-3"
                        aria-invalid={status === "error"}
                      />
                    </div>

                    {/* Quick fill chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_SUGGESTIONS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() =>
                            setMedicineQuery((prev) =>
                              prev ? `${prev}, ${item}` : item,
                            )
                          }
                          className="rounded-lg border border-border bg-secondary/70 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                        >
                          + {item}
                        </button>
                      ))}
                    </div>

                    {status === "error" && errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}
                  </div>

                  {/* Interactive switches */}
                  <div className="grid gap-3 rounded-xl border border-border/80 bg-secondary/40 p-3.5 sm:grid-cols-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label
                        htmlFor="rx-switch"
                        className="flex cursor-pointer items-center gap-2 text-xs font-medium"
                      >
                        <FileText className="h-3.5 w-3.5 text-primary" />
                        Have prescription
                      </Label>
                      <Switch
                        id="rx-switch"
                        checked={hasPrescription}
                        onCheckedChange={setHasPrescription}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <Label
                        htmlFor="urgent-switch"
                        className="cursor-pointer text-xs font-medium"
                      >
                        Urgent / Today
                      </Label>
                      <Switch
                        id="urgent-switch"
                        checked={isUrgent}
                        onCheckedChange={setIsUrgent}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setOpen(false)}
                      className="rounded-xl"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="h-11 rounded-xl px-6 shadow-md shadow-primary/20"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Preparing WhatsApp...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Check on WhatsApp
                        </>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>
    </InquiryModalContext.Provider>
  )
}
