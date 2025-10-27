"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calculator, BookOpen, Atom, ArrowRight, Lightbulb } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { MathSection } from "@/components/math-section"
import { PhysicsSection } from "@/components/physics-section"
import { IndependentWorkSection } from "@/components/independent-work-section"

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<"home" | "math" | "physics" | "independent">("home")

  if (activeSection === "math") {
    return <MathSection onBack={() => setActiveSection("home")} />
  }

  if (activeSection === "physics") {
    return <PhysicsSection onBack={() => setActiveSection("home")} />
  }

  if (activeSection === "independent") {
    return <IndependentWorkSection onBack={() => setActiveSection("home")} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calculator className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">EduCalc</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Bosh sahifa
              </Button>
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Haqida
              </Button>
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Yordam
              </Button>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Matematika va Fizika
            <span className="text-primary block">Formulalar Kalkulyatori</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty max-w-2xl mx-auto leading-relaxed">
            Interaktiv formulalar bilan matematika va fizika masalalarini oson hal qiling. Formulalarni tanlang,
            qiymatlarni kiriting va natijani darhol oling.
          </p>

          {/* Subject Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
              onClick={() => setActiveSection("math")}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl text-foreground">Matematika</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Algebra, geometriya va trigonometriya formulalari
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Boshlash
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
              onClick={() => setActiveSection("physics")}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Atom className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl text-foreground">Fizika</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Mexanika, termodinamika va elektr formulalari
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Boshlash
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
              onClick={() => setActiveSection("independent")}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl text-foreground">Mustaqil ish</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Aniq integral va boshqa mustaqil masalalar
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Boshlash
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">Platformaning imkoniyatlari</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-2">Interaktiv Kalkulyator</h4>
              <p className="text-muted-foreground">
                Formulalarni tanlang va qiymatlarni kiritib, natijani darhol oling
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-2">Keng Formula Bazasi</h4>
              <p className="text-muted-foreground">Matematika va fizikaning barcha asosiy formulalari bir joyda</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Atom className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-2">Oson Foydalanish</h4>
              <p className="text-muted-foreground">Sodda va tushunarli interfeys orqali tez hisoblash</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">© 2025 EduCalc. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  )
}
