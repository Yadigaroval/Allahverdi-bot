"use client"

import { useState } from "react"
import { X, Eye, EyeOff, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/auth-context"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  defaultTab?: "login" | "register"
}

export function AuthModal({ isOpen, onClose, defaultTab = "login" }: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "register">(defaultTab)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [registrationSuccess, setRegistrationSuccess] = useState(false)
  const { signIn, signUp } = useAuth()

  if (!isOpen) return null

  const resetForm = () => {
    setEmail("")
    setPassword("")
    setError("")
    setRegistrationSuccess(false)
  }

  const handleTabChange = (newTab: "login" | "register") => {
    setTab(newTab)
    resetForm()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsSubmitting(true)

    if (!email || !password) {
      setError("Bütün sahələri doldurun")
      setIsSubmitting(false)
      return
    }

    if (password.length < 6) {
      setError("Şifrə minimum 6 simvol olmalıdır")
      setIsSubmitting(false)
      return
    }

    try {
      if (tab === "login") {
        const { error } = await signIn(email, password)
        if (error) {
          if (error.includes("Invalid login credentials")) {
            setError("Email və ya şifrə yanlışdır")
          } else {
            setError(error)
          }
        } else {
          resetForm()
          onClose()
        }
      } else {
        const { error } = await signUp(email, password)
        if (error) {
          if (error.includes("already registered")) {
            setError("Bu email artıq qeydiyyatdan keçib")
          } else {
            setError(error)
          }
        } else {
          setRegistrationSuccess(true)
        }
      }
    } catch {
      setError("Xəta baş verdi")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-card rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
        </button>

        {registrationSuccess ? (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Qeydiyyat Uğurlu!</h2>
            <p className="text-center text-muted-foreground">
              Qeydiyyat uğurla tamamlandı! Email ünvanınıza təsdiq linki göndərildi. 
              Zəhmət olmasa emailinizi yoxlayın və hesabınızı təsdiqləyin.
            </p>
            <Button 
              onClick={() => { 
                setRegistrationSuccess(false)
                setTab("login")
                resetForm()
              }} 
              className="w-full"
            >
              Giriş Səhifəsinə Qayıt
            </Button>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-foreground font-bold">CS</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {tab === "login" ? "Xoş Gəldiniz" : "Qeydiyyat"}
              </h2>
              <p className="text-muted-foreground mt-1">
                {tab === "login" ? "Hesabınıza daxil olun" : "Yeni hesab yaradın"}
              </p>
            </div>

            <div className="flex gap-2 mb-6 p-1 bg-muted rounded-lg">
              <button
                onClick={() => handleTabChange("login")}
                disabled={isSubmitting}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  tab === "login"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Daxil ol
              </button>
              <button
                onClick={() => handleTabChange("register")}
                disabled={isSubmitting}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  tab === "register"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Qeydiyyat
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  disabled={isSubmitting}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Şifrə
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Şifrənizi daxil edin"
                    disabled={isSubmitting}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-500 text-center bg-red-50 dark:bg-red-900/20 p-2 rounded">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gözləyin...
                  </>
                ) : (
                  tab === "login" ? "Daxil ol" : "Qeydiyyatdan keç"
                )}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
