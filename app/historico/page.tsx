// app/historico/page.tsx
"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Plus, Calendar, BookOpen, Search } from "lucide-react"

export default function HistoricoPage() {
  const router = useRouter()
  const [data, setData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 1. Proteção de Rota (Login)
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    if (isLoggedIn !== "true") router.push("/")
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    router.push("/")
  }

  // 2. Busca os dados da API
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/historico')
        const json = await response.json()

        if (json.dados) {
          const dadosFormatados = json.dados.map((item: any) => ({
            time: new Date(item.data_hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            fullDate: new Date(item.data_hora).toLocaleDateString('pt-BR'),
            humidity: Number(item.umidade_relativa),
            temperature: Number(item.temperatura_c),
            book: item.titulo,
            author: item.autor
          }))
          setData(dadosFormatados)
        }
      } catch (error) {
        console.error("Erro:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (isLoading) return <div className="h-screen flex items-center justify-center">Carregando histórico...</div>

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <Header onLogout={handleLogout} />

      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Banco de Livros</h1>
            <p className="text-muted-foreground">Gerenciamento do acervo e dados climáticos</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="mr-2 h-4 w-4" /> Adicionar Novo Livro
          </Button>
        </div>

        {/* Tabela */}
        <Card className="overflow-hidden shadow-sm">
          <CardHeader className="bg-muted/30 border-b flex flex-row items-center justify-between">
            <div>
              <CardTitle>Registros Completos</CardTitle>
              <CardDescription>Visualização em lista do banco de dados</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Search className="mr-2 h-4 w-4" /> Filtrar
            </Button>
          </CardHeader>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                <tr>
                  <th className="px-6 py-3 font-medium">Data / Hora</th>
                  <th className="px-6 py-3 font-medium">Livro</th>
                  <th className="px-6 py-3 font-medium">Autor</th>
                  <th className="px-6 py-3 font-medium text-center">Temp.</th>
                  <th className="px-6 py-3 font-medium text-center">Umid.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.map((item, index) => (
                  <tr key={index} className="bg-background hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{item.fullDate}</span>
                        <span className="text-muted-foreground text-xs">{item.time}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-primary" />
                        {item.book}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{item.author}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        {item.temperature}°C
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {item.humidity}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  )
}