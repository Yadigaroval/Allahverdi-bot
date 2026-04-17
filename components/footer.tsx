import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  products: {
    title: "Məhsullar",
    links: [
      { label: "Proqramlar", href: "#" },
      { label: "Şablonlar", href: "#" },
      { label: "Kurslar", href: "#" },
      { label: "E-Kitablar", href: "#" },
      { label: "Qrafika", href: "#" }
    ]
  },
  company: {
    title: "Şirkət",
    links: [
      { label: "Haqqımızda", href: "#about" },
      { label: "Karyera", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Partnyor ol", href: "#" },
      { label: "Əlaqə", href: "#contact" }
    ]
  },
  support: {
    title: "Dəstək",
    links: [
      { label: "Yardım Mərkəzi", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Qaytarma Siyasəti", href: "#" },
      { label: "Lisenziya", href: "#" },
      { label: "Gizlilik", href: "#" }
    ]
  }
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "Youtube" }
]

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-sm">CS</span>
              </div>
              <span className="font-bold text-xl">CaucasusShop</span>
            </Link>
            <p className="mt-4 text-primary-foreground/70 max-w-sm">
              Qafqazın ən böyük digital məhsullar bazarı. Keyfiyyətli məhsullar, 
              əla qiymətlər.
            </p>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="font-medium mb-3">Yeniliklərdən xəbərdar olun</p>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="email" 
                    placeholder="E-poçt ünvanınız" 
                    className="pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                  />
                </div>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Abunə ol
                </Button>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href}
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            © 2026 CaucasusShop. Bütün hüquqlar qorunur.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link 
                key={social.label}
                href={social.href}
                className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
