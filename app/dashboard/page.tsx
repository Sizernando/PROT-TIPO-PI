// app/dashboard/page.tsx
"use client" // Obrigatório para usar hooks

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Importando seus componentes
import Header from "@/components/header"
import Dashboard from "@/components/dashboard"
import Footer from "@/components/footer"

export default function DashboardPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true) // Estado de carregamento

  // 2. LÓGICA DE PROTEÇÃO DA ROTA
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    
    if (isLoggedIn !== "true") {
      router.push("/") 
    } else {
      setIsLoading(false)
    }
  }, [router])


  // --- INÍCIO DA NOSSA ATUALIZAÇÃO ---

  // 3. Definindo a função de LOGOUT aqui na página "mãe"
  const handleLogout = () => {
    // Limpa o "cookie" de login
    localStorage.removeItem("isLoggedIn") 
    // Manda de volta para a página de login
    router.push("/")
  }

  // --- FIM DA NOSSA ATUALIZAÇÃO ---


  // 4. TELA DE CARREGAMENTO (Enquanto verifica o login)
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    )
  }

  // 5. SEU LAYOUT REAL DO DASHBOARD
  return (
    <div className="flex flex-col min-h-screen bg-background">
      
      {/* Aqui está a mudança! 
        Estamos "entregando" a função handleLogout 
        para o componente Header.
      */}
      <Header onLogout={handleLogout} /> 
      
      <main className="flex-1">
        <Dashboard />
      </main>
      <Footer />
    </div>
  )
}