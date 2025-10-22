"use client"

import { Moon, Sun } from "lucide-react"

interface HeaderProps {
  isDark: boolean
  onToggleTheme: () => void
}

export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 morphic-glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl  from-primary to-secondary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                <img src="https://bot.arycodes.in/logo.png" alt="AryStore" className="rounded-xl" />
              </span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground tracking-tight">AryStore</h1>
              <p className="text-xs text-muted-foreground">Digital Products</p>
            </div>
          </div>

          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-lg morphic-glass-sm hover:bg-muted/50 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5 text-primary" />}
          </button>
        </div>
      </div>
    </header>
  )
}
