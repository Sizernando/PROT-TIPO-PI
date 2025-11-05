"use client"

import { useEffect, useState } from "react"
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Generate random data points for demonstration
const generateData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    data.push({
      time: `${i}:00`,
      humidity: 40 + Math.random() * 40,
      temperature: 18 + Math.random() * 12,
    })
  }
  return data
}

export default function Dashboard() {
  const [data, setData] = useState<Array<{ time: string; humidity: number; temperature: number }>>([])
  const [currentHumidity, setCurrentHumidity] = useState(0)
  const [currentTemperature, setCurrentTemperature] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize data
    const initialData = generateData()
    setData(initialData)

    // Set current values from the last data point
    if (initialData.length > 0) {
      const lastPoint = initialData[initialData.length - 1]
      setCurrentHumidity(Math.round(lastPoint.humidity * 10) / 10)
      setCurrentTemperature(Math.round(lastPoint.temperature * 10) / 10)
    }

    setIsLoading(false)

    // Simulate real-time data updates
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData.slice(1)]
        const newPoint = {
          time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          humidity: 40 + Math.random() * 40,
          temperature: 18 + Math.random() * 12,
        }
        newData.push(newPoint)

        // Update current values
        setCurrentHumidity(Math.round(newPoint.humidity * 10) / 10)
        setCurrentTemperature(Math.round(newPoint.temperature * 10) / 10)

        return newData
      })
    }, 3000) // Update every 3 seconds

    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    return (
      <div className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-96">
            <p className="text-muted-foreground">Carregando dados...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Monitoramento em Tempo Real</h2>
          <p className="text-muted-foreground">Acompanhe os dados de umidade e temperatura do seu ambiente</p>
        </div>

        {/* Current Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Umidade Atual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">{currentHumidity}</span>
                <span className="text-xl text-muted-foreground">%</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Última atualização: agora</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Temperatura Atual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-accent">{currentTemperature}</span>
                <span className="text-xl text-muted-foreground">°C</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Última atualização: agora</p>
            </CardContent>
          </Card>
        </div>

        {/* Chart Section */}
        <Card className="bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Histórico de 24 Horas</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="time" stroke="var(--muted-foreground)" style={{ fontSize: "12px" }} />
                <YAxis
                  stroke="var(--muted-foreground)"
                  style={{ fontSize: "12px" }}
                  label={{ value: "Umidade (%) / Temperatura (°C)", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--foreground)" }}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="line" />
                <Line
                  type="monotone"
                  dataKey="humidity"
                  stroke="var(--chart-1)"
                  name="Umidade (%)"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="var(--chart-4)"
                  name="Temperatura (°C)"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
