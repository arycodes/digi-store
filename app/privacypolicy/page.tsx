"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information.
            </p>

            <h2 className="text-2xl font-medium text-foreground mt-6">Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may collect personal information such as your name, email address, and any data you provide when using our services.
            </p>

            <h2 className="text-2xl font-medium text-foreground mt-6">How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              We use the information to provide, maintain, and improve our services, communicate with you, and ensure the security of our platform.
            </p>

            <h2 className="text-2xl font-medium text-foreground mt-6">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate measures to safeguard your data from unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-medium text-foreground mt-6">Third-Party Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may use third-party services to assist with analytics, payment processing, and other functions. These services follow their own privacy policies.
            </p>

            <h2 className="text-2xl font-medium text-foreground mt-6">Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date.
            </p>

            <h2 className="text-2xl font-medium text-foreground mt-6">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at <a href="mailto:arycodes.in@gmail.com" className="text-primary underline">arycodes.in@gmail.com</a>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
