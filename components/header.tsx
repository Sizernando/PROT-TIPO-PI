// components/header.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button" // 1. Importamos o componente Button

// 2. Definimos o tipo de "props" que o Header vai receber
// Ele agora espera uma função chamada onLogout
type HeaderProps = {
  onLogout: () => void; // onLogout é uma função que não retorna nada (void)
}

// 3. Recebemos a prop "onLogout" aqui
export default function Header({ onLogout }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <header className="fixed top-0 left-0 right-0 bg-primary text-primary-foreground shadow-md z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Site Name */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold tracking-tight">Detector de Umidade</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/historico" className="hover:opacity-80 transition-opacity font-medium">
              Histórico
            </Link>
            <Link href="#tecnologias" className="hover:opacity-80 transition-opacity font-medium">
              Tecnologias
            </Link>
            <Link href="#faq" className="hover:opacity-80 transition-opacity font-medium">
              FAQ
            </Link>
            
            {/* 4. Adicionamos o botão de Sair (Desktop) */}
            <Button 
              onClick={onLogout} 
              variant="destructive" // variant="destructive" deixa o botão vermelho
              size="sm"
            >
              Sair
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-primary-foreground hover:text-primary rounded transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/historico"
              className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded transition-colors"
            >
              Histórico
            </Link>
            <Link
              href="#tecnologias"
              className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded transition-colors"
            >
              Tecnologias
            </Link>
            <Link
              href="#faq"
              className="block px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded transition-colors"
            >
              FAQ
            </Link>
            
            {/* 5. Adicionamos o botão de Sair (Mobile) */}
            <Button 
              onClick={onLogout} 
              variant="destructive"
              className="w-full" // Faz o botão ocupar a largura toda no mobile
            >
              Sair
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}