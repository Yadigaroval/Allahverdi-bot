import { Star, Download } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    id: 1,
    title: "Premium Web Şablonları Paketi",
    category: "Şablonlar",
    price: 49,
    originalPrice: 99,
    rating: 4.9,
    reviews: 234,
    downloads: "5.2K",
    image: "/placeholder-product-1.jpg",
    badge: "Ən Çox Satılan"
  },
  {
    id: 2,
    title: "Python Proqramlaşdırma Kursu",
    category: "Onlayn Kurslar",
    price: 29,
    originalPrice: 79,
    rating: 4.8,
    reviews: 567,
    downloads: "12K",
    image: "/placeholder-product-2.jpg",
    badge: "Yeni"
  },
  {
    id: 3,
    title: "UI/UX Dizayn Kit",
    category: "Qrafik Dizayn",
    price: 39,
    originalPrice: 89,
    rating: 4.7,
    reviews: 189,
    downloads: "3.8K",
    image: "/placeholder-product-3.jpg",
    badge: null
  },
  {
    id: 4,
    title: "Biznes Plan Şablonları",
    category: "Şablonlar",
    price: 19,
    originalPrice: 49,
    rating: 4.6,
    reviews: 412,
    downloads: "8.1K",
    image: "/placeholder-product-4.jpg",
    badge: "Endirim"
  },
  {
    id: 5,
    title: "Adobe Illustrator Masterclass",
    category: "Onlayn Kurslar",
    price: 59,
    originalPrice: 149,
    rating: 4.9,
    reviews: 823,
    downloads: "15K",
    image: "/placeholder-product-5.jpg",
    badge: null
  },
  {
    id: 6,
    title: "E-Kitab: Digital Marketing",
    category: "E-Kitablar",
    price: 15,
    originalPrice: 35,
    rating: 4.5,
    reviews: 156,
    downloads: "2.3K",
    image: "/placeholder-product-6.jpg",
    badge: "Tövsiyə"
  }
]

export function FeaturedProducts() {
  return (
    <section id="products" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Populyar Məhsullar
            </h2>
            <p className="mt-4 text-muted-foreground">
              Ən çox satılan və yüksək reytinqli məhsullarımız
            </p>
          </div>
          <Button variant="outline" className="mt-4 sm:mt-0">
            Hamısına bax
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/10 flex items-center justify-center">
                  <span className="text-6xl font-bold text-foreground/5">
                    {product.id}
                  </span>
                </div>
                {product.badge && (
                  <Badge 
                    className="absolute top-3 left-3 bg-accent text-accent-foreground"
                  >
                    {product.badge}
                  </Badge>
                )}
                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button className="bg-card text-foreground hover:bg-card/90">
                    Ətraflı Bax
                  </Button>
                </div>
              </div>

              <CardContent className="p-5">
                {/* Category */}
                <span className="text-xs font-medium text-accent">
                  {product.category}
                </span>

                {/* Title */}
                <h3 className="mt-2 font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                  {product.title}
                </h3>

                {/* Rating & Downloads */}
                <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                    <span>({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    <span>{product.downloads}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-foreground">
                      ${product.price}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <Button size="sm" variant="outline">
                    Səbətə at
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
