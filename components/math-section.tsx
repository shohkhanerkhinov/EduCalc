"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calculator } from "lucide-react"
import { FormulaCalculator } from "@/components/formula-calculator"
import { SearchBar } from "@/components/search-bar"
import { ThemeToggle } from "@/components/theme-toggle"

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
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b, c } = values
      const discriminant = b * b - 4 * a * c
      return [
        `Diskriminant: D = b² - 4ac = ${b}² - 4×${a}×${c} = ${discriminant}`,
        discriminant >= 0
          ? `√D = √${discriminant} = ${Math.sqrt(discriminant).toFixed(4)}`
          : "D < 0, haqiqiy ildizlar yo'q",
        discriminant >= 0
          ? `x₁ = (-b + √D) / 2a = (${-b} + ${Math.sqrt(discriminant).toFixed(4)}) / ${2 * a} = ${((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(4)}`
          : "",
        discriminant >= 0
          ? `x₂ = (-b - √D) / 2a = (${-b} - ${Math.sqrt(discriminant).toFixed(4)}) / ${2 * a} = ${((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(4)}`
          : "",
      ].filter((step) => step !== "")
    },
  },
  {
    id: "cubic-equation",
    name: "Kub tenglama (Kardano formulasi)",
    description: "ax³ + bx² + cx + d = 0 tenglamaning ildizlari",
    formula: "Kardano formulasi yordamida",
    variables: [
      { name: "a", label: "a koeffitsienti", type: "number" as const },
      { name: "b", label: "b koeffitsienti", type: "number" as const },
      { name: "c", label: "c koeffitsienti", type: "number" as const },
      { name: "d", label: "d koeffitsienti", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b, c, d } = values
      const p = (3 * a * c - b * b) / (3 * a * a)
      const q = (2 * b * b * b - 9 * a * b * c + 27 * a * a * d) / (27 * a * a * a)
      const discriminant = (q / 2) * (q / 2) + (p / 3) * (p / 3) * (p / 3)

      if (discriminant >= 0) {
        const u = Math.cbrt(-q / 2 + Math.sqrt(discriminant))
        const v = Math.cbrt(-q / 2 - Math.sqrt(discriminant))
        const x = u + v - b / (3 * a)
        return `Bitta haqiqiy ildiz: x ≈ ${x.toFixed(4)}`
      } else {
        return "Uchta haqiqiy ildiz mavjud (murakkab hisoblash)"
      }
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b, c, d } = values
      const p = (3 * a * c - b * b) / (3 * a * a)
      const q = (2 * b * b * b - 9 * a * b * c + 27 * a * a * d) / (27 * a * a * a)
      const discriminant = (q / 2) * (q / 2) + (p / 3) * (p / 3) * (p / 3)

      return [
        `p = (3ac - b²) / 3a² = (3×${a}×${c} - ${b}²) / 3×${a}² = ${p.toFixed(4)}`,
        `q = (2b³ - 9abc + 27a²d) / 27a³ = ${q.toFixed(4)}`,
        `Diskriminant = (q/2)² + (p/3)³ = ${discriminant.toFixed(4)}`,
        discriminant >= 0 ? `Bitta haqiqiy ildiz mavjud` : `Uchta haqiqiy ildiz mavjud`,
      ]
    },
  },
  {
    id: "logarithm",
    name: "Logarifm formulalari",
    description: "Logarifmning asosiy xossalari",
    formula: "log_a(x) = ln(x) / ln(a)",
    variables: [
      { name: "a", label: "Asos (a)", type: "number" as const },
      { name: "x", label: "Argument (x)", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, x } = values
      if (a <= 0 || a === 1 || x <= 0) {
        return "Noto'g'ri qiymatlar kiritildi"
      }
      const result = Math.log(x) / Math.log(a)
      return `log₍${a}₎(${x}) = ${result.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, x } = values
      if (a <= 0 || a === 1 || x <= 0) {
        return ["Noto'g'ri qiymatlar: a > 0, a ≠ 1, x > 0 bo'lishi kerak"]
      }
      return [
        `log₍${a}₎(${x}) = ln(${x}) / ln(${a})`,
        `ln(${x}) = ${Math.log(x).toFixed(4)}`,
        `ln(${a}) = ${Math.log(a).toFixed(4)}`,
        `log₍${a}₎(${x}) = ${Math.log(x).toFixed(4)} / ${Math.log(a).toFixed(4)} = ${(Math.log(x) / Math.log(a)).toFixed(4)}`,
      ]
    },
  },
  {
    id: "derivative-power",
    name: "Daraja funksiyasining hosilasi",
    description: "f(x) = x^n funksiyasining hosilasi",
    formula: "f'(x) = n × x^(n-1)",
    variables: [
      { name: "n", label: "Daraja (n)", type: "number" as const },
      { name: "x", label: "x qiymati", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { n, x } = values
      const derivative = n * Math.pow(x, n - 1)
      return `f'(${x}) = ${derivative.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { n, x } = values
      return [
        `f(x) = x^${n}`,
        `f'(x) = ${n} × x^(${n}-1) = ${n} × x^${n - 1}`,
        `f'(${x}) = ${n} × ${x}^${n - 1}`,
        `f'(${x}) = ${n} × ${Math.pow(x, n - 1).toFixed(4)} = ${(n * Math.pow(x, n - 1)).toFixed(4)}`,
      ]
    },
  },
  {
    id: "integral-power",
    name: "Daraja funksiyasining integrali",
    description: "∫x^n dx funksiyasining integrali",
    formula: "∫x^n dx = x^(n+1)/(n+1) + C",
    variables: [
      { name: "n", label: "Daraja (n)", type: "number" as const },
      { name: "x", label: "x qiymati", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { n, x } = values
      if (n === -1) {
        return `∫x^(-1) dx = ln|x| + C = ${Math.log(Math.abs(x)).toFixed(4)} + C`
      }
      const integral = Math.pow(x, n + 1) / (n + 1)
      return `∫x^${n} dx = ${integral.toFixed(4)} + C`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { n, x } = values
      if (n === -1) {
        return [
          `∫x^(-1) dx = ∫(1/x) dx = ln|x| + C`,
          `Berilgan x = ${x} uchun:`,
          `ln|${x}| = ${Math.log(Math.abs(x)).toFixed(4)}`,
        ]
      }
      return [
        `∫x^${n} dx = x^(${n}+1)/(${n}+1) + C = x^${n + 1}/${n + 1} + C`,
        `Berilgan x = ${x} uchun:`,
        `x^${n + 1} = ${x}^${n + 1} = ${Math.pow(x, n + 1).toFixed(4)}`,
        `x^${n + 1}/(${n + 1}) = ${Math.pow(x, n + 1).toFixed(4)}/${n + 1} = ${(Math.pow(x, n + 1) / (n + 1)).toFixed(4)}`,
      ]
    },
  },
  {
    id: "trigonometry-sin",
    name: "Sinus teoremasi",
    description: "Uchburchakda tomonlar va burchaklar orasidagi bog'lanish",
    formula: "a/sin(A) = b/sin(B) = c/sin(C)",
    variables: [
      { name: "a", label: "a tomoni", type: "number" as const },
      { name: "A", label: "A burchagi (gradus)", type: "number" as const },
      { name: "b", label: "b tomoni", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, A, b } = values
      const ARadians = (A * Math.PI) / 180
      const sinA = Math.sin(ARadians)
      const sinB = (b * sinA) / a
      const BRadians = Math.asin(sinB)
      const BDegrees = (BRadians * 180) / Math.PI
      return `B burchagi ≈ ${BDegrees.toFixed(2)}°`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, A, b } = values
      const ARadians = (A * Math.PI) / 180
      const sinA = Math.sin(ARadians)
      const sinB = (b * sinA) / a
      const BRadians = Math.asin(sinB)
      const BDegrees = (BRadians * 180) / Math.PI

      return [
        `Sinus teoremasi: a/sin(A) = b/sin(B)`,
        `A = ${A}° = ${ARadians.toFixed(4)} radian`,
        `sin(A) = sin(${A}°) = ${sinA.toFixed(4)}`,
        `sin(B) = b × sin(A) / a = ${b} × ${sinA.toFixed(4)} / ${a} = ${sinB.toFixed(4)}`,
        `B = arcsin(${sinB.toFixed(4)}) = ${BDegrees.toFixed(2)}°`,
      ]
    },
  },
  {
    id: "cosinus-theorem",
    name: "Kosinus teoremasi",
    description: "Uchburchakda uchinchi tomonni topish",
    formula: "c² = a² + b² - 2ab×cos(C)",
    variables: [
      { name: "a", label: "a tomoni", type: "number" as const },
      { name: "b", label: "b tomoni", type: "number" as const },
      { name: "C", label: "C burchagi (gradus)", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b, C } = values
      const CRadians = (C * Math.PI) / 180
      const cSquared = a * a + b * b - 2 * a * b * Math.cos(CRadians)
      const c = Math.sqrt(cSquared)
      return `c tomoni = ${c.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b, C } = values
      const CRadians = (C * Math.PI) / 180
      const cosC = Math.cos(CRadians)
      const cSquared = a * a + b * b - 2 * a * b * cosC

      return [
        `Kosinus teoremasi: c² = a² + b² - 2ab×cos(C)`,
        `C = ${C}° = ${CRadians.toFixed(4)} radian`,
        `cos(C) = cos(${C}°) = ${cosC.toFixed(4)}`,
        `c² = ${a}² + ${b}² - 2×${a}×${b}×${cosC.toFixed(4)}`,
        `c² = ${(a * a).toFixed(4)} + ${(b * b).toFixed(4)} - ${(2 * a * b * cosC).toFixed(4)}`,
        `c² = ${cSquared.toFixed(4)}`,
        `c = √${cSquared.toFixed(4)} = ${Math.sqrt(cSquared).toFixed(4)}`,
      ]
    },
  },
  {
    id: "binomial-theorem",
    name: "Binom teoremasi",
    description: "(a + b)^n ning yoyilmasi",
    formula: "(a + b)^n = Σ C(n,k) × a^(n-k) × b^k",
    variables: [
      { name: "a", label: "a qiymati", type: "number" as const },
      { name: "b", label: "b qiymati", type: "number" as const },
      { name: "n", label: "n darajasi", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { a, b, n } = values
      if (n > 10) return "n ≤ 10 bo'lishi kerak"
      const result = Math.pow(a + b, n)
      return `(${a} + ${b})^${n} = ${result.toFixed(4)}`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b, n } = values
      if (n > 10) return ["n ≤ 10 bo'lishi kerak"]

      const steps = [
        `(a + b)^n = (${a} + ${b})^${n}`,
        `Oddiy hisoblash: (${a} + ${b})^${n} = ${Math.pow(a + b, n).toFixed(4)}`,
      ]

      if (n <= 4) {
        steps.push(`Yoyilma ko'rinishi:`)
        for (let k = 0; k <= n; k++) {
          const coefficient = factorial(n) / (factorial(k) * factorial(n - k))
          const term = coefficient * Math.pow(a, n - k) * Math.pow(b, k)
          steps.push(
            `C(${n},${k}) × ${a}^${n - k} × ${b}^${k} = ${coefficient} × ${Math.pow(a, n - k).toFixed(2)} × ${Math.pow(b, k).toFixed(2)} = ${term.toFixed(4)}`,
          )
        }
      }

      return steps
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { r } = values
      return [
        `S = π × r²`,
        `S = π × ${r}²`,
        `S = π × ${(r * r).toFixed(4)}`,
        `S = ${(Math.PI * r * r).toFixed(4)} kvadrat birlik`,
      ]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b, c } = values
      const p = (a + b + c) / 2
      return [
        `Yarim perimetr: p = (a + b + c) / 2 = (${a} + ${b} + ${c}) / 2 = ${p.toFixed(4)}`,
        `p - a = ${p.toFixed(4)} - ${a} = ${(p - a).toFixed(4)}`,
        `p - b = ${p.toFixed(4)} - ${b} = ${(p - b).toFixed(4)}`,
        `p - c = ${p.toFixed(4)} - ${c} = ${(p - c).toFixed(4)}`,
        `S = √(p × (p-a) × (p-b) × (p-c))`,
        `S = √(${p.toFixed(4)} × ${(p - a).toFixed(4)} × ${(p - b).toFixed(4)} × ${(p - c).toFixed(4)})`,
        `S = ${Math.sqrt(p * (p - a) * (p - b) * (p - c)).toFixed(4)} kvadrat birlik`,
      ]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { a, b } = values
      return [
        `c² = a² + b²`,
        `c² = ${a}² + ${b}²`,
        `c² = ${(a * a).toFixed(4)} + ${(b * b).toFixed(4)}`,
        `c² = ${(a * a + b * b).toFixed(4)}`,
        `c = √${(a * a + b * b).toFixed(4)} = ${Math.sqrt(a * a + b * b).toFixed(4)} birlik`,
      ]
    },
  },
]

function factorial(n: number): number {
  if (n <= 1) return 1
  return n * factorial(n - 1)
}

export function MathSection({ onBack }: MathSectionProps) {
  const [selectedFormula, setSelectedFormula] = useState<(typeof mathFormulas)[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFormulas = mathFormulas.filter(
    (formula) =>
      formula.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (selectedFormula) {
    return <FormulaCalculator formula={selectedFormula} onBack={() => setSelectedFormula(null)} subject="Matematika" />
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
                <h1 className="text-xl font-bold text-foreground">Matematika Formulalari</h1>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-2">Matematika Formulalari</h2>
          <p className="text-muted-foreground mb-8 text-lg">Kerakli formulani tanlang va hisoblashni boshlang</p>

          <SearchBar onSearch={setSearchQuery} placeholder="Matematik formulalarni qidiring..." />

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

          {searchQuery && filteredFormulas.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Hech qanday formula topilmadi</p>
              <p className="text-muted-foreground">Boshqa kalit so'zlar bilan qidiring</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
