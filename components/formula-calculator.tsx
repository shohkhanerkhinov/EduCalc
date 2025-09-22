"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Calculator, RotateCcw } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface Variable {
  name: string
  label: string
  type: "number"
  defaultValue?: number
}

interface Formula {
  id: string
  name: string
  description: string
  formula: string
  variables: Variable[]
  calculate: (values: Record<string, number>) => string
}

interface FormulaCalculatorProps {
  formula: Formula
  onBack: () => void
  subject: string
}

export function FormulaCalculator({ formula, onBack, subject }: FormulaCalculatorProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const initialValues: Record<string, string> = {}
    formula.variables.forEach((variable) => {
      initialValues[variable.name] = variable.defaultValue?.toString() || ""
    })
    return initialValues
  })

  const [result, setResult] = useState<string>("")
  const [error, setError] = useState<string>("")

  const handleInputChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setError("")
    setResult("")
  }

  const handleCalculate = () => {
    try {
      // Validate all inputs
      const numericValues: Record<string, number> = {}
      for (const variable of formula.variables) {
        const value = values[variable.name]
        if (!value || value.trim() === "") {
          setError(`${variable.label} qiymatini kiriting`)
          return
        }
        const numValue = Number.parseFloat(value)
        if (isNaN(numValue)) {
          setError(`${variable.label} uchun to'g'ri son kiriting`)
          return
        }
        numericValues[variable.name] = numValue
      }

      // Calculate result
      const calculationResult = formula.calculate(numericValues)
      setResult(calculationResult)
      setError("")
    } catch (err) {
      setError("Hisoblashda xatolik yuz berdi")
    }
  }

  const handleReset = () => {
    const resetValues: Record<string, string> = {}
    formula.variables.forEach((variable) => {
      resetValues[variable.name] = variable.defaultValue?.toString() || ""
    })
    setValues(resetValues)
    setResult("")
    setError("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {subject}ga qaytish
            </Button>
            <div className="flex items-center gap-2">
              <Calculator className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-foreground">{formula.name}</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Formula Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">{formula.name}</CardTitle>
                  <CardDescription className="text-lg text-muted-foreground">{formula.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Formula:</h3>
                    <div className="text-2xl font-mono text-primary bg-background/50 rounded-lg p-4 text-center">
                      {formula.formula}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Variables Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">O'zgaruvchilar</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {formula.variables.map((variable) => (
                      <div key={variable.name} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-mono font-semibold text-primary">{variable.name}</span>
                        </div>
                        <span className="text-muted-foreground">{variable.label}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Calculator */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-foreground flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Kalkulyator
                  </CardTitle>
                  <CardDescription>Qiymatlarni kiriting va natijani oling</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Input Fields */}
                  {formula.variables.map((variable) => (
                    <div key={variable.name} className="space-y-2">
                      <Label htmlFor={variable.name} className="text-sm font-medium text-foreground">
                        {variable.label}
                      </Label>
                      <Input
                        id={variable.name}
                        type="number"
                        step="any"
                        value={values[variable.name]}
                        onChange={(e) => handleInputChange(variable.name, e.target.value)}
                        placeholder={`${variable.name} qiymatini kiriting`}
                        className="text-lg"
                      />
                    </div>
                  ))}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleCalculate} className="flex-1">
                      <Calculator className="h-4 w-4 mr-2" />
                      Hisoblash
                    </Button>
                    <Button variant="outline" onClick={handleReset}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Tozalash
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Result */}
              {result && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">Natija</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-background/50 rounded-lg p-4">
                      <div className="text-xl font-mono text-primary text-center">{result}</div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Error */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
