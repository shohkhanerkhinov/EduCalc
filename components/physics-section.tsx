"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Atom } from "lucide-react"
import { FormulaCalculator } from "@/components/formula-calculator"
import { SearchBar } from "@/components/search-bar"
import { ThemeToggle } from "@/components/theme-toggle"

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
    getCalculationSteps: (values: Record<string, number>) => {
      const { s, t } = values
      return [`v = s / t`, `v = ${s} m / ${t} s`, `v = ${(s / t).toFixed(4)} m/s`]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { m, a } = values
      return [`F = m × a`, `F = ${m} kg × ${a} m/s²`, `F = ${(m * a).toFixed(4)} N (Nyuton)`]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { m, v } = values
      return [
        `Ek = (m × v²) / 2`,
        `Ek = (${m} kg × ${v}² m²/s²) / 2`,
        `Ek = (${m} × ${(v * v).toFixed(4)}) / 2`,
        `Ek = ${(m * v * v).toFixed(4)} / 2`,
        `Ek = ${((m * v * v) / 2).toFixed(4)} J (Joul)`,
      ]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { m, g, h } = values
      return [`Ep = m × g × h`, `Ep = ${m} kg × ${g} m/s² × ${h} m`, `Ep = ${(m * g * h).toFixed(4)} J (Joul)`]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { I, R } = values
      return [`U = I × R`, `U = ${I} A × ${R} Ω`, `U = ${(I * R).toFixed(4)} V (Volt)`]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { U, I } = values
      return [`P = U × I`, `P = ${U} V × ${I} A`, `P = ${(U * I).toFixed(4)} W (Vatt)`]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { m, V } = values
      return [`ρ = m / V`, `ρ = ${m} kg / ${V} m³`, `ρ = ${(m / V).toFixed(4)} kg/m³`]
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
    getCalculationSteps: (values: Record<string, number>) => {
      const { F, S } = values
      return [`P = F / S`, `P = ${F} N / ${S} m²`, `P = ${(F / S).toFixed(4)} Pa (Paskal)`]
    },
  },
  {
    id: "relativistic-energy",
    name: "Relyativistik energiya (Eynshteyn)",
    description: "Massa-energiya ekvivalenti",
    formula: "E = mc²",
    variables: [
      { name: "m", label: "Massa (m), kg", type: "number" as const },
      { name: "c", label: "Yorug'lik tezligi (c), m/s", type: "number" as const, defaultValue: 299792458 },
    ],
    calculate: (values: Record<string, number>) => {
      const { m, c } = values
      const E = m * c * c
      return `E = ${E.toExponential(4)} J (Joul)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { m, c } = values
      return [
        `E = mc²`,
        `E = ${m} kg × (${c} m/s)²`,
        `E = ${m} × ${(c * c).toExponential(4)}`,
        `E = ${(m * c * c).toExponential(4)} J (Joul)`,
      ]
    },
  },
  {
    id: "wave-equation",
    name: "To'lqin tenglamasi",
    description: "To'lqin tezligi, chastota va to'lqin uzunligi",
    formula: "v = f × λ",
    variables: [
      { name: "f", label: "Chastota (f), Hz", type: "number" as const },
      { name: "lambda", label: "To'lqin uzunligi (λ), metr", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { f, lambda } = values
      const v = f * lambda
      return `v = ${v.toFixed(4)} m/s`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { f, lambda } = values
      return [`v = f × λ`, `v = ${f} Hz × ${lambda} m`, `v = ${(f * lambda).toFixed(4)} m/s`]
    },
  },
  {
    id: "doppler-effect",
    name: "Doppler effekti",
    description: "Harakat qilayotgan manbadan kelayotgan to'lqin chastotasi",
    formula: "f' = f × (v + vr) / (v + vs)",
    variables: [
      { name: "f", label: "Asl chastota (f), Hz", type: "number" as const },
      { name: "v", label: "To'lqin tezligi (v), m/s", type: "number" as const, defaultValue: 343 },
      { name: "vr", label: "Qabul qiluvchi tezligi (vr), m/s", type: "number" as const },
      { name: "vs", label: "Manba tezligi (vs), m/s", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { f, v, vr, vs } = values
      const fPrime = (f * (v + vr)) / (v + vs)
      return `f' = ${fPrime.toFixed(4)} Hz`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { f, v, vr, vs } = values
      return [
        `f' = f × (v + vr) / (v + vs)`,
        `f' = ${f} × (${v} + ${vr}) / (${v} + ${vs})`,
        `f' = ${f} × ${(v + vr).toFixed(4)} / ${(v + vs).toFixed(4)}`,
        `f' = ${f} × ${((v + vr) / (v + vs)).toFixed(4)}`,
        `f' = ${((f * (v + vr)) / (v + vs)).toFixed(4)} Hz`,
      ]
    },
  },
  {
    id: "gravitational-force",
    name: "Gravitatsiya kuchi (Nyuton qonuni)",
    description: "Ikki jism orasidagi gravitatsiya kuchi",
    formula: "F = G × (m₁ × m₂) / r²",
    variables: [
      { name: "m1", label: "Birinchi jism massasi (m₁), kg", type: "number" as const },
      { name: "m2", label: "Ikkinchi jism massasi (m₂), kg", type: "number" as const },
      { name: "r", label: "Masofa (r), metr", type: "number" as const },
      { name: "G", label: "Gravitatsiya doimiysi (G)", type: "number" as const, defaultValue: 6.674e-11 },
    ],
    calculate: (values: Record<string, number>) => {
      const { m1, m2, r, G } = values
      const F = (G * (m1 * m2)) / (r * r)
      return `F = ${F.toExponential(4)} N`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { m1, m2, r, G } = values
      return [
        `F = G × (m₁ × m₂) / r²`,
        `F = ${G.toExponential(3)} × (${m1} × ${m2}) / ${r}²`,
        `F = ${G.toExponential(3)} × ${(m1 * m2).toExponential(3)} / ${(r * r).toFixed(4)}`,
        `F = ${((G * (m1 * m2)) / (r * r)).toExponential(4)} N`,
      ]
    },
  },
  {
    id: "ideal-gas-law",
    name: "Ideal gaz qonuni",
    description: "Gaz holati tenglamasi",
    formula: "PV = nRT",
    variables: [
      { name: "P", label: "Bosim (P), Pa", type: "number" as const },
      { name: "V", label: "Hajm (V), m³", type: "number" as const },
      { name: "n", label: "Modda miqdori (n), mol", type: "number" as const },
      { name: "R", label: "Gaz doimiysi (R)", type: "number" as const, defaultValue: 8.314 },
    ],
    calculate: (values: Record<string, number>) => {
      const { P, V, n, R } = values
      const T = (P * V) / (n * R)
      return `T = ${T.toFixed(4)} K (Kelvin)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { P, V, n, R } = values
      return [
        `PV = nRT, shuning uchun T = PV / (nR)`,
        `T = (${P} Pa × ${V} m³) / (${n} mol × ${R} J/(mol·K))`,
        `T = ${(P * V).toFixed(4)} / ${(n * R).toFixed(4)}`,
        `T = ${((P * V) / (n * R)).toFixed(4)} K (Kelvin)`,
      ]
    },
  },
  {
    id: "magnetic-force",
    name: "Magnit kuchi (Lorents kuchi)",
    description: "Magnit maydondagi zaryadlangan zarrachaga ta'sir etuvchi kuch",
    formula: "F = q × v × B × sin(θ)",
    variables: [
      { name: "q", label: "Zaryad (q), Kulon", type: "number" as const },
      { name: "v", label: "Tezlik (v), m/s", type: "number" as const },
      { name: "B", label: "Magnit maydon (B), Tesla", type: "number" as const },
      { name: "theta", label: "Burchak (θ), gradus", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { q, v, B, theta } = values
      const thetaRad = (theta * Math.PI) / 180
      const F = q * v * B * Math.sin(thetaRad)
      return `F = ${F.toFixed(4)} N`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { q, v, B, theta } = values
      const thetaRad = (theta * Math.PI) / 180
      return [
        `F = q × v × B × sin(θ)`,
        `θ = ${theta}° = ${thetaRad.toFixed(4)} radian`,
        `sin(${theta}°) = ${Math.sin(thetaRad).toFixed(4)}`,
        `F = ${q} C × ${v} m/s × ${B} T × ${Math.sin(thetaRad).toFixed(4)}`,
        `F = ${(q * v * B * Math.sin(thetaRad)).toFixed(4)} N`,
      ]
    },
  },
  {
    id: "capacitor-energy",
    name: "Kondensator energiyasi",
    description: "Kondensatorda to'plangan energiya",
    formula: "E = ½ × C × U²",
    variables: [
      { name: "C", label: "Sig'im (C), Farad", type: "number" as const },
      { name: "U", label: "Kuchlanish (U), Volt", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { C, U } = values
      const E = 0.5 * C * U * U
      return `E = ${E.toFixed(4)} J`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { C, U } = values
      return [
        `E = ½ × C × U²`,
        `E = 0.5 × ${C} F × ${U}² V²`,
        `E = 0.5 × ${C} × ${(U * U).toFixed(4)}`,
        `E = ${(0.5 * C * U * U).toFixed(4)} J`,
      ]
    },
  },
  {
    id: "schrodinger-equation",
    name: "Shredinger tenglamasi",
    description: "Kvant mexanikada zarrachaning to'lqin funksiyasi",
    formula: "iℏ ∂ψ/∂t = Ĥψ (soddalashtirilgan: E = ℏω)",
    variables: [
      { name: "hbar", label: "Plank doimiysi (ℏ), J·s", type: "number" as const, defaultValue: 1.054571817e-34 },
      { name: "omega", label: "Burchak chastotasi (ω), rad/s", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { hbar, omega } = values
      const E = hbar * omega
      return `E = ${E.toExponential(4)} J (Energiya)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { hbar, omega } = values
      return [
        `Shredinger tenglamasi: iℏ ∂ψ/∂t = Ĥψ`,
        `Soddalashtirilgan shakl: E = ℏω`,
        `E = ${hbar.toExponential(3)} J·s × ${omega} rad/s`,
        `E = ${(hbar * omega).toExponential(4)} J`,
        `Bu zarrachaning kvant energiyasi`,
      ]
    },
  },
  {
    id: "dirac-equation",
    name: "Dirak tenglamasi",
    description: "Fermionlar (elektron, kvark) uchun relyativistik tenglama",
    formula: "(iℏγᵘ∂ᵤ - mc)ψ = 0 (soddalashtirilgan: E² = (pc)² + (mc²)²)",
    variables: [
      { name: "p", label: "Impuls (p), kg·m/s", type: "number" as const },
      { name: "m", label: "Massa (m), kg", type: "number" as const },
      { name: "c", label: "Yorug'lik tezligi (c), m/s", type: "number" as const, defaultValue: 299792458 },
    ],
    calculate: (values: Record<string, number>) => {
      const { p, m, c } = values
      const E = Math.sqrt((p * c) ** 2 + (m * c * c) ** 2)
      return `E = ${E.toExponential(4)} J (Relyativistik energiya)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { p, m, c } = values
      return [
        `Dirak tenglamasi: (iℏγᵘ∂ᵤ - mc)ψ = 0`,
        `Energiya-impuls munosabati: E² = (pc)² + (mc²)²`,
        `E² = (${p} × ${c})² + (${m} × ${c}²)²`,
        `E² = ${((p * c) ** 2).toExponential(4)} + ${((m * c * c) ** 2).toExponential(4)}`,
        `E = √(${((p * c) ** 2 + (m * c * c) ** 2).toExponential(4)})`,
        `E = ${Math.sqrt((p * c) ** 2 + (m * c * c) ** 2).toExponential(4)} J`,
      ]
    },
  },
  {
    id: "navier-stokes",
    name: "Navye-Stoks tenglamasi",
    description: "Suyuqlik va gazlarning harakati (soddalashtirilgan)",
    formula: "ρ(∂v/∂t + v·∇v) = -∇p + μ∇²v + f (sodda: Δp = ρgh)",
    variables: [
      { name: "rho", label: "Zichlik (ρ), kg/m³", type: "number" as const },
      { name: "g", label: "Gravitatsiya (g), m/s²", type: "number" as const, defaultValue: 9.81 },
      { name: "h", label: "Balandlik (h), metr", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { rho, g, h } = values
      const deltaP = rho * g * h
      return `Δp = ${deltaP.toFixed(4)} Pa (Bosim farqi)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { rho, g, h } = values
      return [
        `To'liq Navye-Stoks: ρ(∂v/∂t + v·∇v) = -∇p + μ∇²v + f`,
        `Soddalashtirilgan (gidrostatik bosim): Δp = ρgh`,
        `Δp = ${rho} kg/m³ × ${g} m/s² × ${h} m`,
        `Δp = ${(rho * g * h).toFixed(4)} Pa`,
        `Bu suyuqlik ustunining bosimi`,
      ]
    },
  },
  {
    id: "einstein-field-equations",
    name: "Eynshteynning maydon tenglamalari",
    description: "Umumiy nisbiylik nazariyasi (soddalashtirilgan)",
    formula: "Gᵤᵥ + Λgᵤᵥ = (8πG/c⁴)Tᵤᵥ (sodda: Rs = 2GM/c²)",
    variables: [
      { name: "G", label: "Gravitatsiya doimiysi (G)", type: "number" as const, defaultValue: 6.674e-11 },
      { name: "M", label: "Massa (M), kg", type: "number" as const },
      { name: "c", label: "Yorug'lik tezligi (c), m/s", type: "number" as const, defaultValue: 299792458 },
    ],
    calculate: (values: Record<string, number>) => {
      const { G, M, c } = values
      const Rs = (2 * G * M) / (c * c)
      return `Rs = ${Rs.toExponential(4)} m (Shvartsshild radiusi)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { G, M, c } = values
      return [
        `Eynshteyn tenglamalari: Gᵤᵥ + Λgᵤᵥ = (8πG/c⁴)Tᵤᵥ`,
        `Shvartsshild radiusi (qora tuynuk): Rs = 2GM/c²`,
        `Rs = 2 × ${G.toExponential(3)} × ${M} / (${c})²`,
        `Rs = ${(2 * G * M).toExponential(4)} / ${(c * c).toExponential(4)}`,
        `Rs = ${((2 * G * M) / (c * c)).toExponential(4)} m`,
        `Bu massaning qora tuynukka aylanish radiusi`,
      ]
    },
  },
  {
    id: "standard-model-lagrangian",
    name: "Standart Model Lagranjiani",
    description: "Zarralar fizikasi va kuchlar nazariyasi (soddalashtirilgan)",
    formula: "ℒ = ℒgauge + ℒfermion + ℒHiggs + ℒYukawa (sodda: E = hf)",
    variables: [
      { name: "h", label: "Plank doimiysi (h), J·s", type: "number" as const, defaultValue: 6.62607015e-34 },
      { name: "f", label: "Chastota (f), Hz", type: "number" as const },
    ],
    calculate: (values: Record<string, number>) => {
      const { h, f } = values
      const E = h * f
      return `E = ${E.toExponential(4)} J (Foton energiyasi)`
    },
    getCalculationSteps: (values: Record<string, number>) => {
      const { h, f } = values
      return [
        `Standart Model: ℒ = ℒgauge + ℒfermion + ℒHiggs + ℒYukawa`,
        `Soddalashtirilgan (foton energiyasi): E = hf`,
        `E = ${h.toExponential(3)} J·s × ${f} Hz`,
        `E = ${(h * f).toExponential(4)} J`,
        `Bu kvant maydon nazariyasining asosi`,
      ]
    },
  },
]

export function PhysicsSection({ onBack }: PhysicsSectionProps) {
  const [selectedFormula, setSelectedFormula] = useState<(typeof physicsFormulas)[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFormulas = physicsFormulas.filter(
    (formula) =>
      formula.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (selectedFormula) {
    return <FormulaCalculator formula={selectedFormula} onBack={() => setSelectedFormula(null)} subject="Fizika" />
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
                <Atom className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold text-foreground">Fizika Formulalari</h1>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-2">Fizika Formulalari</h2>
          <p className="text-muted-foreground mb-8 text-lg">Kerakli formulani tanlang va hisoblashni boshlang</p>

          <SearchBar onSearch={setSearchQuery} placeholder="Fizika formulalarini qidiring..." />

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
