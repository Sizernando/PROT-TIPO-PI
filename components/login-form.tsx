// components/login-form.tsx
"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation" // 1. Importe o useRouter
import { Mail, Lock, Droplets } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function LoginForm() {
  const router = useRouter() // 2. Inicialize o router
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("") // 3. Adicione um estado de erro

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("") // Limpa erros antigos

    // --- LÓGICA DE LOGIN SIMULADA ---
    // Defina seu usuário e senha "corretos" aqui
    const mockEmail = "admin@biblioteca.com"
    const mockPassword = "1234"

    // Simula uma pequena demora de rede (opcional)
    setTimeout(() => {
      if (email === mockEmail && password === mockPassword) {
        // SUCESSO!
        
        // 4. Salva no navegador que o usuário está logado
        localStorage.setItem("isLoggedIn", "true") 
        
        // 5. Redireciona para o dashboard
        router.push("/dashboard") 
        
      } else {
        // FALHA!
        
        // 6. Define a mensagem de erro
        setError("Email ou senha inválidos.")
        setIsLoading(false) // Para o loading
      }
    }, 500) // 0.5 segundos de delay
  }

  return (
    <Card className="border-border shadow-lg">
      <CardHeader className="space-y-2 text-center">
        <div className="flex justify-center mb-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary">
            <Droplets className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-foreground">Biblioteca - Umidade do Ar</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Acesse o sistema de monitoramento ambiental
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="seu.email@biblioteca.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-foreground">
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
                required
              />
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end">
            <a href="#" className="text-xs text-primary hover:text-secondary transition-colors">
              Esqueceu a senha?
            </a>
          </div>

          {/* 7. MOSTRAR MENSAGEM DE ERRO (se houver) */}
          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-secondary text-primary-foreground font-semibold py-2 rounded-lg transition-colors"
          >
            {isLoading ? "Entrando..." : "Entrar"}
          </Button>

          {/* Register Link */}
          <div className="text-center text-sm text-muted-foreground">
            Não tem uma conta?{" "}
            <a href="#" className="text-primary hover:text-secondary font-medium transition-colors">
              Registre-se
            </a>
          </div>
        </form>

        {/* Footer Info */}
        <div className="mt-6 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">Sistema de Monitoramento de Umidade da Biblioteca</p>
        </div>
      </CardContent>
    </Card>
  )
}