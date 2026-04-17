"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingCart, Search, Wallet, LogOut, Settings, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"
import { useTheme } from "@/context/theme-context"
import { AuthModal } from "@/components/auth-modal"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authTab, setAuthTab] = useState<"login" | "register">("login")
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { user, profile, isAdmin, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const openLogin = () => {
    setAuthTab("login")
    setShowAuthModal(true)
  }

  const openRegister = () => {
    setAuthTab("register")
    setShowAuthModal(true)
  }

  const handleSignOut = async () => {
    await signOut()
    setShowUserMenu(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">CS</span>
              </div>
              <span className="font-bold text-xl text-foreground">CaucasusShop</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/#products" className="text-muted-foreground hover:text-foreground transition-colors">
                Məhsullar
              </Link>
              <Link href="/#categories" className="text-muted-foreground hover:text-foreground transition-colors">
                Kateqoriyalar
              </Link>
              <Link href="/balans" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                <Wallet className="w-4 h-4" />
                Balans
              </Link>
              <Link href="/#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Əlaqə
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-foreground"
                aria-label="Toggle theme"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
              
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-muted-foreground hover:text-foreground transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-medium">
                        {user.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-foreground">{user.email?.split("@")[0]}</p>
                      <p className="text-xs text-accent font-semibold">{(profile?.balance || 0).toFixed(2)} AZN</p>
                    </div>
                  </button>

                  {showUserMenu && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setShowUserMenu(false)}
                      />
                      <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-xl shadow-lg z-20 overflow-hidden">
                        <div className="px-4 py-2 border-b border-border">
                          <p className="text-xs text-muted-foreground">Rol</p>
                          <p className="text-sm font-medium text-foreground capitalize">{profile?.role || "uye"}</p>
                        </div>
                        <Link
                          href="/balans"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors text-foreground"
                        >
                          <Wallet className="w-4 h-4" />
                          Balans Artır
                        </Link>
                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors text-foreground"
                          >
                            <Settings className="w-4 h-4" />
                            Admin Panel
                          </Link>
                        )}
                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors text-red-500 w-full text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          Çıxış
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <>
                  <Button variant="outline" size="sm" onClick={openLogin}>
                    Daxil ol
                  </Button>
                  <Button size="sm" onClick={openRegister}>
                    Qeydiyyat
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-foreground"
                aria-label="Toggle theme"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
              <button
                className="text-foreground"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              {user && (
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-border">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-primary-foreground font-medium">
                      {user.email?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user.email?.split("@")[0]}</p>
                    <p className="text-sm text-accent font-semibold">{(profile?.balance || 0).toFixed(2)} AZN</p>
                    <p className="text-xs text-muted-foreground capitalize">Rol: {profile?.role || "uye"}</p>
                  </div>
                </div>
              )}
              <nav className="flex flex-col gap-4">
                <Link
                  href="/#products"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Məhsullar
                </Link>
                <Link
                  href="/#categories"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kateqoriyalar
                </Link>
                <Link
                  href="/balans"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Wallet className="w-4 h-4" />
                  Balans Artır
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Settings className="w-4 h-4" />
                    Admin Panel
                  </Link>
                )}
                <Link
                  href="/#contact"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Əlaqə
                </Link>
                <div className="flex gap-2 pt-4 border-t border-border">
                  {user ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-red-500"
                      onClick={() => {
                        handleSignOut()
                        setIsMenuOpen(false)
                      }}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Çıxış
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => {
                          openLogin()
                          setIsMenuOpen(false)
                        }}
                      >
                        Daxil ol
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => {
                          openRegister()
                          setIsMenuOpen(false)
                        }}
                      >
                        Qeydiyyat
                      </Button>
                    </>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab={authTab}
      />
    </>
  )
}
