"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calculator } from "lucide-react"
import { FormulaCalculator } from "@/components/formula-calculator"
import { SearchBar } from "@/components/search-bar"
import { ThemeToggle } from "@/components/theme-toggle"

interface IndependentWorkSectionProps {
  onBack: () => void
}

const independentWorkFormulas = [
  {
    id: "definite-integral",
    name: "Aniq integral - Daraja funksiyasi",
    description:
      "∫ₐᵇ x^n dx - Daraja funksiyasining aniq integrali. Funksiyaning quyi chegara a dan yuqori chegara b gacha bo'lgan maydonini hisoblaydi.",
    explanation:
      "Aniq integral - bu funksiya grafigi ostidagi maydonni hisoblash usuli. Daraja funksiyasi x^n ning antiderivativasi x^(n+1)/(n+1) ga teng.",
    formula: "∫ₐᵇ x^n dx = [x^(n+1)/(n+1)]ₐᵇ = b^(n+1)/(n+1) - a^(n+1)/(n+1)",
    example: "Misol: ∫₀¹ x dx = [x²/2]₀¹ = 1/2 - 0 = 1/2",
    variables: [
      { name: "n", label: "Daraja (n)", type: "number" as const },
      { name: "a", label: "Quyi chegara (a)", type: "number" as const },
      { name: "b", label: "Yuqori chegara (b)", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { n, a, b } = values
      if (n === -1) {
        const result = Math.log(Math.abs(b)) - Math.log(Math.abs(a))
        return `∫ₐᵇ (1/x)dx = ln|b| - ln|a| = ${result.toFixed(4)}`
      }
      const antiderivative = (x: number) => Math.pow(x, n + 1) / (n + 1)
      const result = antiderivative(b) - antiderivative(a)
      return `∫₍${a}₎⁽${b}⁾ x^${n} dx = ${result.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { n, a, b } = values
      if (n === -1) {
        return [
          `∫₍${a}₎⁽${b}⁾ (1/x)dx = [ln|x|]₍${a}₎⁽${b}⁾`,
          `= ln|${b}| - ln|${a}|`,
          `= ${Math.log(Math.abs(b)).toFixed(4)} - ${Math.log(Math.abs(a)).toFixed(4)}`,
          `= ${(Math.log(Math.abs(b)) - Math.log(Math.abs(a))).toFixed(4)}`,
        ]
      }

      const antiderivative = (x: number) => Math.pow(x, n + 1) / (n + 1)
      const atB = antiderivative(b)
      const atA = antiderivative(a)
      const result = atB - atA

      return [
        `∫₍${a}₎⁽${b}⁾ x^${n} dx = [x^(${n}+1)/(${n}+1)]₍${a}₎⁽${b}⁾`,
        `= [x^${n + 1}/${n + 1}]₍${a}₎⁽${b}⁾`,
        `Yuqori chegara (x = ${b}): ${b}^${n + 1}/${n + 1} = ${Math.pow(b, n + 1).toFixed(4)}/${n + 1} = ${atB.toFixed(4)}`,
        `Quyi chegara (x = ${a}): ${a}^${n + 1}/${n + 1} = ${Math.pow(a, n + 1).toFixed(4)}/${n + 1} = ${atA.toFixed(4)}`,
        `Natija = ${atB.toFixed(4)} - ${atA.toFixed(4)} = ${result.toFixed(4)}`,
      ]
    },
  },
  {
    id: "definite-integral-sin",
    name: "Aniq integral - Sinus funksiyasi",
    description:
      "∫ₐᵇ sin(x)dx - Sinus funksiyasining aniq integrali. Sinus funksiyasining quyi chegara a dan yuqori chegara b gacha bo'lgan maydonini hisoblaydi.",
    explanation:
      "Sinus funksiyasining antiderivativasi -cos(x) ga teng. Aniq integral qiymatini topish uchun yuqori chegara va quyi chegara qiymatlarini ayiramiz.",
    formula: "∫ₐᵇ sin(x)dx = [-cos(x)]ₐᵇ = -cos(b) - (-cos(a)) = -cos(b) + cos(a)",
    example: "Misol: ∫₀^π sin(x)dx = [-cos(x)]₀^π = -cos(π) + cos(0) = 1 + 1 = 2",
    variables: [
      { name: "a", label: "Quyi chegara (a, radian)", type: "number" as const },
      { name: "b", label: "Yuqori chegara (b, radian)", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b } = values
      const result = -Math.cos(b) - -Math.cos(a)
      return `∫₍${a}₎⁽${b}⁾ sin(x)dx = ${result.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b } = values
      const cosA = Math.cos(a)
      const cosB = Math.cos(b)
      const result = -cosB - -cosA

      return [
        `∫₍${a}₎⁽${b}⁾ sin(x)dx = [-cos(x)]₍${a}₎⁽${b}⁾`,
        `= -cos(${b}) - (-cos(${a}))`,
        `= -cos(${b}) + cos(${a})`,
        `= -${cosB.toFixed(4)} + ${cosA.toFixed(4)}`,
        `= ${result.toFixed(4)}`,
      ]
    },
  },
  {
    id: "definite-integral-cos",
    name: "Aniq integral - Kosinus funksiyasi",
    description:
      "∫ₐᵇ cos(x)dx - Kosinus funksiyasining aniq integrali. Kosinus funksiyasining quyi chegara a dan yuqori chegara b gacha bo'lgan maydonini hisoblaydi.",
    explanation:
      "Kosinus funksiyasining antiderivativasi sin(x) ga teng. Aniq integral qiymatini topish uchun yuqori chegara va quyi chegara qiymatlarini ayiramiz.",
    formula: "∫ₐᵇ cos(x)dx = [sin(x)]ₐᵇ = sin(b) - sin(a)",
    example: "Misol: ∫₀^(π/2) cos(x)dx = [sin(x)]₀^(π/2) = sin(π/2) - sin(0) = 1 - 0 = 1",
    variables: [
      { name: "a", label: "Quyi chegara (a, radian)", type: "number" as const },
      { name: "b", label: "Yuqori chegara (b, radian)", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b } = values
      const result = Math.sin(b) - Math.sin(a)
      return `∫₍${a}₎⁽${b}⁾ cos(x)dx = ${result.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b } = values
      const sinA = Math.sin(a)
      const sinB = Math.sin(b)
      const result = sinB - sinA

      return [
        `∫₍${a}₎⁽${b}⁾ cos(x)dx = [sin(x)]₍${a}₎⁽${b}⁾`,
        `= sin(${b}) - sin(${a})`,
        `= ${sinB.toFixed(4)} - ${sinA.toFixed(4)}`,
        `= ${result.toFixed(4)}`,
      ]
    },
  },
  {
    id: "definite-integral-exp",
    name: "Aniq integral - Eksponensial funksiyasi",
    description:
      "∫ₐᵇ e^x dx - Eksponensial funksiyasining aniq integrali. e^x funksiyasining quyi chegara a dan yuqori chegara b gacha bo'lgan maydonini hisoblaydi.",
    explanation:
      "Eksponensial funksiyasi e^x ning antiderivativasi o'ziga teng, ya'ni e^x. Aniq integral qiymatini topish uchun yuqori chegara va quyi chegara qiymatlarini ayiramiz.",
    formula: "∫ₐᵇ e^x dx = [e^x]ₐᵇ = e^b - e^a",
    example: "Misol: ∫₀¹ e^x dx = [e^x]₀¹ = e¹ - e⁰ = e - 1 ≈ 2.718 - 1 = 1.718",
    variables: [
      { name: "a", label: "Quyi chegara (a)", type: "number" as const },
      { name: "b", label: "Yuqori chegara (b)", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b } = values
      const result = Math.exp(b) - Math.exp(a)
      return `∫₍${a}₎⁽${b}⁾ e^x dx = ${result.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b } = values
      const expA = Math.exp(a)
      const expB = Math.exp(b)
      const result = expB - expA

      return [
        `∫₍${a}₎⁽${b}⁾ e^x dx = [e^x]₍${a}₎⁽${b}⁾`,
        `= e^${b} - e^${a}`,
        `= ${expB.toFixed(4)} - ${expA.toFixed(4)}`,
        `= ${result.toFixed(4)}`,
      ]
    },
  },
]

export function IndependentWorkSection({ onBack }: IndependentWorkSectionProps) {
  const [selectedFormula, setSelectedFormula] = useState<(typeof independentWorkFormulas)[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFormulas = independentWorkFormulas.filter(
    (formula) =>
      formula.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (selectedFormula) {
    return (
      <FormulaCalculator formula={selectedFormula} onBack={() => setSelectedFormula(null)} subject="Mustaqil ish" />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Orqaga
              </Button>
              <div className="flex items-center gap-2">
                <Calculator className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold text-foreground">Mustaqil ish</h1>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-2">Aniq integral formulalari</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Aniq integrallarni hisoblash uchun formulalarni tanlang. Har bir formula uchun qadma-qadamli hisoblash
            jarayoni ko'rsatiladi.
          </p>

          <SearchBar onSearch={setSearchQuery} placeholder="Integral formulalarni qidiring..." />

          {searchQuery && (
            <p className="text-muted-foreground mb-4 text-center">
              "{searchQuery}" bo'yicha {filteredFormulas.length} ta formula topildi
            </p>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFormulas.map((formula) => (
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
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="bg-muted/50 rounded-lg p-3 border border-border">
                      <p className="text-xs font-semibold text-muted-foreground mb-1">📝 Tushuntirish:</p>
                      <p className="text-sm text-foreground leading-relaxed">{formula.explanation}</p>
                    </div>

                    <div className="bg-primary/5 rounded-lg p-4 border-2 border-primary/20">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">📐 Formula:</p>
                      <div className="bg-white dark:bg-slate-900 rounded p-4 border border-border">
                        <div className="space-y-2">
                          {formula.id === "definite-integral" && (
                            <div className="text-sm font-mono text-foreground leading-relaxed">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span>∫₀¹ x dx</span>
                                <span>=</span>
                                <span>[x²/2]₀¹</span>
                                <span>=</span>
                                <span>1/2 - 0</span>
                                <span>=</span>
                                <span className="font-bold text-primary">1/2</span>
                              </div>
                            </div>
                          )}
                          {formula.id === "definite-integral-sin" && (
                            <div className="text-sm font-mono text-foreground leading-relaxed">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span>∫₀^π sin(x)dx</span>
                                <span>=</span>
                                <span>[-cos(x)]₀^π</span>
                                <span>=</span>
                                <span>-cos(π) + cos(0)</span>
                                <span>=</span>
                                <span className="font-bold text-primary">2</span>
                              </div>
                            </div>
                          )}
                          {formula.id === "definite-integral-cos" && (
                            <div className="text-sm font-mono text-foreground leading-relaxed">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span>∫₀^(π/2) cos(x)dx</span>
                                <span>=</span>
                                <span>[sin(x)]₀^(π/2)</span>
                                <span>=</span>
                                <span>sin(π/2) - sin(0)</span>
                                <span>=</span>
                                <span className="font-bold text-primary">1</span>
                              </div>
                            </div>
                          )}
                          {formula.id === "definite-integral-exp" && (
                            <div className="text-sm font-mono text-foreground leading-relaxed">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span>∫₀¹ e^x dx</span>
                                <span>=</span>
                                <span>[e^x]₀¹</span>
                                <span>=</span>
                                <span>e - 1</span>
                                <span>=</span>
                                <span className="font-bold text-primary">≈ 1.718</span>
                              </div>
                            </div>
                          )}
                          {![
                            "definite-integral",
                            "definite-integral-sin",
                            "definite-integral-cos",
                            "definite-integral-exp",
                          ].includes(formula.id) && (
                            <code className="text-sm font-mono text-foreground whitespace-pre-wrap break-words leading-relaxed">
                              {formula.formula}
                            </code>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="bg-primary/5 rounded-lg p-4 border-2 border-primary/20">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">📝 Misol:</p>
                      <p className="text-sm text-foreground leading-relaxed">{formula.example}</p>
                    </div>

                    <div className="bg-primary/5 rounded-lg p-4 border-2 border-primary/20">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">📝 O'zgaruvchilar:</p>
                      <ul className="text-sm text-foreground space-y-1">
                        {formula.variables.map((variable) => (
                          <li key={variable.name} className="flex items-center gap-2">
                            <span className="font-semibold">{variable.name}</span>
                            <span className="text-muted-foreground">{variable.label}</span>
                            <span className="text-xs bg-primary/10 px-2 py-1 rounded">{variable.type}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
