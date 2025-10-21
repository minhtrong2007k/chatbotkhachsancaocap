"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">L</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-serif font-bold text-foreground">Luxury Hotel</h1>
              <p className="text-xs text-muted-foreground">Hồ Chí Minh</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              Giới thiệu
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Dịch vụ
            </a>
            <a href="#rooms" className="text-foreground hover:text-primary transition-colors">
              Phòng ốc
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên hệ
            </a>
          </nav>

          {/* Phone & Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href="tel:028.12345678"
              className="hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Phone size={18} />
              <span className="text-sm font-medium">028.12345678</span>
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <a href="#about" className="text-foreground hover:text-primary transition-colors py-2">
              Giới thiệu
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors py-2">
              Dịch vụ
            </a>
            <a href="#rooms" className="text-foreground hover:text-primary transition-colors py-2">
              Phòng ốc
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors py-2">
              Liên hệ
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
