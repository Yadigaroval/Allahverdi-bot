"use client"

export const dynamic = "force-dynamic"

import { useState, useRef } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/context/auth-context"
import { createClient } from "@/lib/supabase/client"
import { Wallet, CreditCard, Copy, Check, Clock, AlertCircle, Upload, Image as ImageIcon, X } from "lucide-react"
import Link from "next/link"

const CARD_NUMBER = "4169-7388-4268-5673"
const CARD_OWNER = "N..Y..M..Q"

const presetAmounts = [5, 10, 20, 50, 100, 200]

export default function BalansPage() {
  const { user, profile } = useAuth()
  const [amount, setAmount] = useState("")
  const [copied, setCopied] = useState(false)
  const [step, setStep] = useState<"select" | "payment" | "confirm">("select")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()

  const copyCardNumber = () => {
    navigator.clipboard.writeText(CARD_NUMBER.replace(/-/g, ""))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleAmountSelect = (value: number) => {
    setAmount(value.toString())
  }

  const handleProceed = () => {
    if (parseFloat(amount) > 0) {
      setStep("payment")
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith("image/")) {
        setUploadError("Yalnız şəkil faylları yüklənə bilər")
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        setUploadError("Fayl ölçüsü 5MB-dan az olmalıdır")
        return
      }
      setUploadError("")
      setReceiptFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setReceiptPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeFile = () => {
    setReceiptFile(null)
    setReceiptPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmitPayment = async () => {
    if (!receiptFile || !user) {
      setUploadError("Ödəniş çekinin şəklini yükləyin")
      return
    }

    setIsSubmitting(true)
    setUploadError("")

    try {
      // Upload receipt image
      const fileExt = receiptFile.name.split(".").pop()
      const fileName = `${user.id}_${Date.now()}.${fileExt}`
      const filePath = `receipts/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from("receipts")
        .upload(filePath, receiptFile)

      if (uploadError) {
        throw uploadError
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("receipts")
        .getPublicUrl(filePath)

      // Create payment record
      const { error: paymentError } = await supabase
        .from("payments")
        .insert({
          user_id: user.id,
          amount: parseFloat(amount),
          receipt_url: publicUrl,
          status: "pending"
        })

      if (paymentError) {
        throw paymentError
      }

      setSubmitted(true)
      setStep("confirm")
    } catch (error) {
      console.error("Payment submission error:", error)
      setUploadError("Xəta baş verdi. Yenidən cəhd edin.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <Card className="max-w-md mx-4 w-full">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                Daxil olmaq lazımdır
              </h2>
              <p className="text-muted-foreground mb-6">
                Balans artırmaq üçün hesabınıza daxil olun
              </p>
              <Link href="/">
                <Button>Ana Səhifəyə Qayıt</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Balance Overview */}
          <Card className="mb-8 bg-gradient-to-br from-primary to-primary/80">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-foreground/20 rounded-2xl flex items-center justify-center">
                  <Wallet className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground/80 text-sm">Cari Balans</p>
                  <p className="text-3xl font-bold text-primary-foreground">
                    {(profile?.balance || 0).toFixed(2)} AZN
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Flow */}
          {step === "select" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Balans Artır
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Məbləğ seçin (AZN)
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {presetAmounts.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => handleAmountSelect(preset)}
                        className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                          amount === preset.toString()
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border hover:border-accent/50 text-foreground"
                        }`}
                      >
                        {preset} AZN
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Və ya məbləği daxil edin
                  </label>
                  <div className="relative">
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      min="1"
                      className="text-lg pr-16"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                      AZN
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleProceed}
                  disabled={!amount || parseFloat(amount) <= 0}
                  className="w-full"
                  size="lg"
                >
                  Davam et
                </Button>
              </CardContent>
            </Card>
          )}

          {step === "payment" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Ödəniş Məlumatları
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 bg-muted rounded-xl">
                  <p className="text-sm text-muted-foreground mb-1">Ödəniləcək məbləğ</p>
                  <p className="text-2xl font-bold text-foreground">{amount} AZN</p>
                </div>

                <div className="border border-border rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Kart ilə ödəniş</p>
                      <p className="text-sm text-muted-foreground">Aşağıdakı karta köçürmə edin</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-muted-foreground uppercase tracking-wider">
                        Kart Nömrəsi
                      </label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="flex-1 text-lg font-mono bg-muted px-3 py-2 rounded-lg text-foreground">
                          {CARD_NUMBER}
                        </code>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={copyCardNumber}
                          className="shrink-0"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-muted-foreground uppercase tracking-wider">
                        Kart Sahibi
                      </label>
                      <p className="text-lg font-medium text-foreground mt-1">{CARD_OWNER}</p>
                    </div>
                  </div>
                </div>

                {/* Receipt Upload */}
                <div className="border border-border rounded-xl p-6">
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Ödəniş çekinin şəklini yükləyin *
                  </label>
                  
                  {receiptPreview ? (
                    <div className="relative">
                      <img 
                        src={receiptPreview} 
                        alt="Receipt preview" 
                        className="w-full max-h-64 object-contain rounded-lg border border-border"
                      />
                      <button
                        onClick={removeFile}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-accent/50 transition-colors"
                    >
                      <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <p className="text-foreground font-medium mb-1">Şəkil yükləmək üçün klikləyin</p>
                      <p className="text-sm text-muted-foreground">PNG, JPG - max 5MB</p>
                    </div>
                  )}
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  
                  {uploadError && (
                    <p className="text-sm text-red-500 mt-2">{uploadError}</p>
                  )}
                </div>

                <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    <strong>Qeyd:</strong> Köçürmə etdikdən sonra çekin şəklini yükləyin. 
                    Ödənişiniz admin tərəfindən yoxlanıldıqdan sonra balansınıza əlavə ediləcək.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStep("select")
                      removeFile()
                    }}
                    className="flex-1"
                  >
                    Geri
                  </Button>
                  <Button
                    onClick={handleSubmitPayment}
                    disabled={isSubmitting || !receiptFile}
                    className="flex-1"
                  >
                    {isSubmitting ? "Göndərilir..." : "Ödəniş Etdim"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === "confirm" && submitted && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">
                  Sorğu Göndərildi
                </h2>
                <p className="text-muted-foreground mb-6">
                  {amount} AZN məbləğində balans artırma sorğunuz göndərildi. 
                  Admin yoxladıqdan sonra balansınız yenilənəcək.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStep("select")
                      setAmount("")
                      setSubmitted(false)
                      removeFile()
                    }}
                  >
                    Yeni Ödəniş
                  </Button>
                  <Link href="/">
                    <Button>Ana Səhifə</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
