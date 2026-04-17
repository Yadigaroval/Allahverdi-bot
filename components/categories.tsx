import { 
  Code, 
  FileText, 
  GraduationCap, 
  Palette, 
  Music, 
  Camera,
  Wallet,
  ArrowRight
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const categories = [
  {
    icon: Wallet,
    title: "Balans Artır",
    description: "Hesabınıza balans yükləyin",
    count: "Sürətli",
    color: "bg-emerald-500/10 text-emerald-600",
    href: "/balans"
  },
  {
    icon: Code,
    title: "Proqram Təminatı",
    description: "Lisenziyalı proqramlar və alətlər",
    count: "2,500+",
    color: "bg-blue-500/10 text-blue-600",
    href: "#"
  },
  {
    icon: FileText,
    title: "Şablonlar",
    description: "Web, prezentasiya və sənəd şablonları",
    count: "3,200+",
    color: "bg-green-500/10 text-green-600",
    href: "#"
  },
  {
    icon: GraduationCap,
    title: "Onlayn Kurslar",
    description: "Peşəkar inkişaf üçün videokurslar",
    count: "850+",
    color: "bg-orange-500/10 text-orange-600",
    href: "#"
  },
  {
    icon: Palette,
    title: "Qrafik Dizayn",
    description: "Loqolar, ikonlar və illüstrasiyalar",
    count: "1,800+",
    color: "bg-pink-500/10 text-pink-600",
    href: "#"
  },
  {
    icon: Music,
    title: "Audio & Musiqi",
    description: "Səs effektləri və musiqi lisenziyaları",
    count: "1,200+",
    color: "bg-purple-500/10 text-purple-600",
    href: "#"
  },
  {
    icon: Camera,
    title: "Foto & Video",
    description: "Stok fotolar və video materiallar",
    count: "4,500+",
    color: "bg-cyan-500/10 text-cyan-600",
    href: "#"
  }
]

export function Categories() {
  return (
    <section id="categories" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Kateqoriyalar
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            İstədiyiniz digital məhsulu asanlıqla tapın
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.title} href={category.href}>
              <Card 
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border hover:border-accent/50 h-full"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center`}>
                      <category.icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {category.count}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    Baxın
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
