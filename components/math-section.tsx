"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calculator } from "lucide-react"
import { FormulaCalculator } from "@/components/formula-calculator"

interface MathSectionProps {
  onBack: () => void
}

const mathFormulas = [
  {
    id: "quadratic",
    name: "Kvadrat tenglama",
    description: "ax² + bx + c = 0 tenglamaning ildizlari",
    formula: "x = (-b ± √(b² - 4ac)) / 2a",
    variables: [
      { name: "a", label: "a koeffitsienti", type: "number" as const },
      { name: "b", label: "b koeffitsienti", type: "number" as const },
      { name: "c", label: "c koeffitsienti", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b, c } = values
      const discriminant = b * b - 4 * a * c
      if (discriminant < 0) {
        return "Haqiqiy ildizlar mavjud emas"
      }
      const x1 = (-b + Math.sqrt(discriminant)) / (2 * a)
      const x2 = (-b - Math.sqrt(discriminant)) / (2 * a)
      return `x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`
    },
  },
  {
    id: "circle-area",
    name: "Aylana yuzasi",
    description: "Aylana yuzasini hisoblash",
    formula: "S = πr²",
    variables: [{ name: "r", label: "Radius (r)", type: "number" as const }],
    calculate: (values: Record<string, number>) => {
      const { r } = values
      const area = Math.PI * r * r
      return `S = ${area.toFixed(4)} kvadrat birlik`
    },
  },
  {
    id: "triangle-area",
    name: "Uchburchak yuzasi",
    description: "Uchburchak yuzasini hisoblash (Geron formulasi)",
    formula: "S = √(p(p-a)(p-b)(p-c)), p = (a+b+c)/2",
    variables: [
      { name: "a", label: "a tomoni", type: "number" as const },
      { name: "b", label: "b tomoni", type: "number" as const },
      { name: "c", label: "c tomoni", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b, c } = values
      const p = (a + b + c) / 2
      const area = Math.sqrt(p * (p - a) * (p - b) * (p - c))
      return `S = ${area.toFixed(4)} kvadrat birlik`
    },
  },
  {
    id: "pythagorean",
    name: "Pifagor teoremasi",
    description: "To'g'ri burchakli uchburchakda gipotenuza",
    formula: "c = √(a² + b²)",
    variables: [
      { name: "a", label: "a kateti", type: "number" as const },
      { name: "b", label: "b kateti", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b } = values
      const c = Math.sqrt(a * a + b * b)
      return `c = ${c.toFixed(4)} birlik`
    },
  },
]

export function MathSection({ onBack }: MathSectionProps) {
  const [selectedFormula, setSelectedFormula] = useState<(typeof mathFormulas)[0] | null>(null)

  if (selectedFormula) {
    return <FormulaCalculator formula={selectedFormula} onBack={() => setSelectedFormula(null)} subject="Matematika" />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Orqaga
            </Button>
            <div className="flex items-center gap-2">
              <Calculator className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-foreground">Matematika Formulalari</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-2">Matematika Formulalari</h2>
          <p className="text-muted-foreground mb-8 text-lg">Kerakli formulani tanlang va hisoblashni boshlang</p>

          <div className="grid md:grid-cols-2 gap-6">
            {mathFormulas.map((formula) => (
              <Card
                key={formula.id}
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
                onClick={() => setSelectedFormula(formula)}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {formula.name}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">{formula.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-lg p-4 mb-4">
                    <code className="text-sm font-mono text-foreground">{formula.formula}</code>
                  </div>
                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Hisoblash
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
