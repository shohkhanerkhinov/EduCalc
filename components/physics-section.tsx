"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Atom } from "lucide-react"
import { FormulaCalculator } from "@/components/formula-calculator"

interface PhysicsSectionProps {
  onBack: () => void
}

const physicsFormulas = [
  {
    id: "velocity",
    name: "Tezlik formulasi",
    description: "Tekis harakat tezligini hisoblash",
    formula: "v = s / t",
    variables: [
      { name: "s", label: "Masofa (s), metr", type: "number" as const },
      { name: "t", label: "Vaqt (t), sekund", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { s, t } = values
      const v = s / t
      return `v = ${v.toFixed(4)} m/s`
    },
  },
  {
    id: "force",
    name: "Nyutonning ikkinchi qonuni",
    description: "Kuch, massa va tezlanish orasidagi bog'lanish",
    formula: "F = m × a",
    variables: [
      { name: "m", label: "Massa (m), kg", type: "number" as const },
      { name: "a", label: "Tezlanish (a), m/s²", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { m, a } = values
      const F = m * a
      return `F = ${F.toFixed(4)} N (Nyuton)`
    },
  },
  {
    id: "kinetic-energy",
    name: "Kinetik energiya",
    description: "Harakat energiyasini hisoblash",
    formula: "Ek = (m × v²) / 2",
    variables: [
      { name: "m", label: "Massa (m), kg", type: "number" as const },
      { name: "v", label: "Tezlik (v), m/s", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { m, v } = values
      const Ek = (m * v * v) / 2
      return `Ek = ${Ek.toFixed(4)} J (Joul)`
    },
  },
  {
    id: "potential-energy",
    name: "Potensial energiya",
    description: "Gravitatsion potensial energiya",
    formula: "Ep = m × g × h",
    variables: [
      { name: "m", label: "Massa (m), kg", type: "number" as const },
      { name: "g", label: "Gravitatsiya tezlanishi (g), m/s²", type: "number" as const, defaultValue: 9.81 },
      { name: "h", label: "Balandlik (h), metr", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { m, g, h } = values
      const Ep = m * g * h
      return `Ep = ${Ep.toFixed(4)} J (Joul)`
    },
  },
  {
    id: "ohms-law",
    name: "Om qonuni",
    description: "Kuchlanish, tok va qarshilik orasidagi bog'lanish",
    formula: "U = I × R",
    variables: [
      { name: "I", label: "Tok kuchi (I), Amper", type: "number" as const },
      { name: "R", label: "Qarshilik (R), Om", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { I, R } = values
      const U = I * R
      return `U = ${U.toFixed(4)} V (Volt)`
    },
  },
  {
    id: "power",
    name: "Elektr quvvati",
    description: "Elektr quvvatini hisoblash",
    formula: "P = U × I",
    variables: [
      { name: "U", label: "Kuchlanish (U), Volt", type: "number" as const },
      { name: "I", label: "Tok kuchi (I), Amper", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { U, I } = values
      const P = U * I
      return `P = ${P.toFixed(4)} W (Vatt)`
    },
  },
  {
    id: "density",
    name: "Zichlik formulasi",
    description: "Moddaning zichligini hisoblash",
    formula: "ρ = m / V",
    variables: [
      { name: "m", label: "Massa (m), kg", type: "number" as const },
      { name: "V", label: "Hajm (V), m³", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { m, V } = values
      const density = m / V
      return `ρ = ${density.toFixed(4)} kg/m³`
    },
  },
  {
    id: "pressure",
    name: "Bosim formulasi",
    description: "Bosimni hisoblash",
    formula: "P = F / S",
    variables: [
      { name: "F", label: "Kuch (F), Nyuton", type: "number" as const },
      { name: "S", label: "Yuza (S), m²", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { F, S } = values
      const P = F / S
      return `P = ${P.toFixed(4)} Pa (Paskal)`
    },
  },
]

export function PhysicsSection({ onBack }: PhysicsSectionProps) {
  const [selectedFormula, setSelectedFormula] = useState<(typeof physicsFormulas)[0] | null>(null)

  if (selectedFormula) {
    return <FormulaCalculator formula={selectedFormula} onBack={() => setSelectedFormula(null)} subject="Fizika" />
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
              <Atom className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-foreground">Fizika Formulalari</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-2">Fizika Formulalari</h2>
          <p className="text-muted-foreground mb-8 text-lg">Kerakli formulani tanlang va hisoblashni boshlang</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {physicsFormulas.map((formula) => (
              <Card
                key={formula.id}
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
                onClick={() => setSelectedFormula(formula)}
              >
                <CardHeader>
                  <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">
                    {formula.name}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground text-sm">{formula.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-lg p-3 mb-4">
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
