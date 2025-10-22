"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ArrowLeft } from "lucide-react"

export default function TermsPolicy() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches
    const savedTheme = localStorage.getItem("theme")

    if (savedTheme) {
      setIsDark(savedTheme === "dark")
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    } else {
      setIsDark(isDarkMode)
      document.documentElement.classList.toggle("dark", isDarkMode)
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    localStorage.setItem("theme", newIsDark ? "dark" : "light")
    document.documentElement.classList.toggle("dark", newIsDark)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="morphic-glass rounded-2xl p-8 md:p-12 mb-16 space-y-6">
            <h1 className="text-4xl md:text-5xl font-light text-foreground tracking-tight">
              Terms & Policy
            </h1>

            <section className="space-y-4">
              <h2 className="text-2xl font-medium text-foreground">Terms of Service</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using our services, you agree to comply with our Terms of Service. You must not misuse the platform, attempt unauthorized access, or disrupt services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-medium text-foreground">General Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to update our policies, terms, or services at any time. Changes will be reflected on this page with an updated date. Users are encouraged to review periodically.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-medium text-foreground">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about terms or policies, contact us at <a href="mailto:arycodes.in@gmail.com" className="text-primary underline">arycodes.in@gmail.com</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
