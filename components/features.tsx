import { Shield, Zap, Clock, HeadphonesIcon } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Təhlükəsiz Ödəniş",
    description: "256-bit SSL şifrələmə ilə bütün ödənişləriniz qorunur"
  },
  {
    icon: Zap,
    title: "Ani Çatdırılma",
    description: "Ödəniş edildikdən dərhal sonra məhsulunuzu əldə edin"
  },
  {
    icon: Clock,
    title: "Ömür Boyu Giriş",
    description: "Bir dəfə alın, həmişə istifadə edin"
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Dəstək",
    description: "Hər zaman sizin üçün buradayıq"
  }
]

export function Features() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-14 h-14 mx-auto bg-primary-foreground/10 rounded-2xl flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/70">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
