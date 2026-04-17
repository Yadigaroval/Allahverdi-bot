"use client"

export const dynamic = "force-dynamic"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { useAuth } from "@/context/auth-context"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Users, 
  Wallet, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  TrendingUp,
  ShieldCheck,
  Image as ImageIcon,
  Globe,
  X
} from "lucide-react"
import Link from "next/link"

interface Payment {
  id: string
  user_id: string
  amount: number
  receipt_url: string | null
  status: "pending" | "approved" | "rejected"
  created_at: string
  profiles?: {
    email: string
    role: string
    ip_address: string | null
  }
}

interface Profile {
  id: string
  email: string
  balance: number
  role: "uye" | "sahip"
  ip_address: string | null
  created_at: string
}

export default function AdminPage() {
  const { user, profile, isAdmin } = useAuth()
  const [payments, setPayments] = useState<Payment[]>([])
  const [users, setUsers] = useState<Profile[]>([])
  const [activeTab, setActiveTab] = useState<"payments" | "users">("payments")
  const [isLoading, setIsLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    if (isAdmin) {
      loadData()
    }
  }, [isAdmin])

  const loadData = async () => {
    setIsLoading(true)
    
    // Fetch payments with user info
    const { data: paymentsData } = await supabase
      .from("payments")
      .select(`
        *,
        profiles:user_id (
          email,
          role,
          ip_address
        )
      `)
      .order("created_at", { ascending: false })

    if (paymentsData) {
      setPayments(paymentsData)
    }

    // Fetch all users
    const { data: usersData } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })

    if (usersData) {
      setUsers(usersData)
    }

    setIsLoading(false)
  }

  const handleApprove = async (paymentId: string) => {
    const payment = payments.find(p => p.id === paymentId)
    if (!payment) return

    // Update payment status
    const { error: paymentError } = await supabase
      .from("payments")
      .update({ status: "approved" })
      .eq("id", paymentId)

    if (paymentError) {
      console.error("Payment update error:", paymentError)
      return
    }

    // Get current user balance
    const { data: userData } = await supabase
      .from("profiles")
      .select("balance")
      .eq("id", payment.user_id)
      .single()

    if (userData) {
      // Update user balance
      const newBalance = (userData.balance || 0) + payment.amount
      await supabase
        .from("profiles")
        .update({ balance: newBalance })
        .eq("id", payment.user_id)
    }

    loadData()
  }

  const handleReject = async (paymentId: string) => {
    const { error } = await supabase
      .from("payments")
      .update({ status: "rejected" })
      .eq("id", paymentId)

    if (error) {
      console.error("Payment rejection error:", error)
      return
    }

    loadData()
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
                Admin panelinə daxil olmaq üçün hesabınıza daxil olun
              </p>
              <Link href="/">
                <Button>Ana Səhifəyə Qayıt</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20">
          <Card className="max-w-md mx-4 w-full">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                Giriş Qadağandır
              </h2>
              <p className="text-muted-foreground mb-6">
                Bu səhifəyə yalnız adminlər daxil ola bilər
              </p>
              <Link href="/">
                <Button>Ana Səhifəyə Qayıt</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const pendingPayments = payments.filter(p => p.status === "pending")
  const totalUsers = users.length
  const totalBalance = users.reduce((sum, u) => sum + (u.balance || 0), 0)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground mt-1">
              Salam, {user.email?.split("@")[0]}! CaucasusShop idarəetmə paneli
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Gözləyən Ödənişlər</p>
                    <p className="text-2xl font-bold text-foreground">{pendingPayments.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Ümumi İstifadəçilər</p>
                    <p className="text-2xl font-bold text-foreground">{totalUsers}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Ümumi Balans</p>
                    <p className="text-2xl font-bold text-foreground">{totalBalance.toFixed(2)} AZN</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Təsdiqlənmiş</p>
                    <p className="text-2xl font-bold text-foreground">
                      {payments.filter(p => p.status === "approved").reduce((sum, p) => sum + p.amount, 0).toFixed(2)} AZN
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 p-1 bg-muted rounded-lg w-fit">
            <button
              onClick={() => setActiveTab("payments")}
              className={`py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === "payments"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Ödənişlər
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === "users"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              İstifadəçilər
            </button>
          </div>

          {/* Payments Tab */}
          {activeTab === "payments" && (
            <Card>
              <CardHeader>
                <CardTitle>Ödəniş Sorğuları</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-12 text-muted-foreground">
                    Yüklənir...
                  </div>
                ) : payments.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    Hələ heç bir ödəniş sorğusu yoxdur
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Məbləğ</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Çek</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tarix</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Əməliyyat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payments.map((payment) => (
                          <tr key={payment.id} className="border-b border-border">
                            <td className="py-3 px-4 text-foreground">{payment.profiles?.email || "N/A"}</td>
                            <td className="py-3 px-4 text-foreground font-semibold">{payment.amount} AZN</td>
                            <td className="py-3 px-4">
                              {payment.receipt_url ? (
                                <button
                                  onClick={() => setSelectedImage(payment.receipt_url)}
                                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                                >
                                  <ImageIcon className="w-4 h-4" />
                                  Bax
                                </button>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-muted-foreground text-sm">
                              {new Date(payment.created_at).toLocaleString("az-AZ")}
                            </td>
                            <td className="py-3 px-4">
                              {payment.status === "pending" && (
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600">
                                  <Clock className="w-3 h-3" /> Gözləyir
                                </span>
                              )}
                              {payment.status === "approved" && (
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                                  <CheckCircle className="w-3 h-3" /> Təsdiqləndi
                                </span>
                              )}
                              {payment.status === "rejected" && (
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-600">
                                  <XCircle className="w-3 h-3" /> Rədd edildi
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {payment.status === "pending" && (
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    onClick={() => handleApprove(payment.id)}
                                    className="bg-green-600 hover:bg-green-700"
                                  >
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Təsdiqlə
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleReject(payment.id)}
                                    className="text-red-600 border-red-200 hover:bg-red-50 dark:hover:bg-red-900/20"
                                  >
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Rədd et
                                  </Button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <Card>
              <CardHeader>
                <CardTitle>İstifadəçilər</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-12 text-muted-foreground">
                    Yüklənir...
                  </div>
                ) : users.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    Hələ heç bir istifadəçi yoxdur
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Balans</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Rol</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">IP Adresi</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Qeydiyyat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u.id} className="border-b border-border">
                            <td className="py-3 px-4 text-foreground font-medium">{u.email}</td>
                            <td className="py-3 px-4 text-foreground font-semibold">{(u.balance || 0).toFixed(2)} AZN</td>
                            <td className="py-3 px-4">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                u.role === "sahip" 
                                  ? "bg-purple-500/10 text-purple-600" 
                                  : "bg-blue-500/10 text-blue-600"
                              }`}>
                                {u.role === "sahip" ? (
                                  <>
                                    <ShieldCheck className="w-3 h-3" />
                                    Sahib
                                  </>
                                ) : (
                                  <>
                                    <Users className="w-3 h-3" />
                                    Üye
                                  </>
                                )}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              {u.ip_address ? (
                                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                                  <Globe className="w-3 h-3" />
                                  {u.ip_address}
                                </span>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-muted-foreground text-sm">
                              {new Date(u.created_at).toLocaleString("az-AZ")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 backdrop-blur-sm">
          <div className="relative max-w-3xl max-h-[90vh] m-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedImage}
              alt="Receipt"
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  )
}
