import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-accent/10 rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Satıcı olmaq istəyirsiniz?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Digital məhsullarınızı CaucasusShop-da satın və minlərlə 
              müştəriyə çatın. Qeydiyyat pulsuz və sadədir.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Satıcı ol
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg">
                Daha çox öyrən
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  )
}
