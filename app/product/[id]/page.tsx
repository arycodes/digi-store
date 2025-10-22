"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Copy, Check, ExternalLink } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import { products } from "@/app/Assets/products"


type Params = Promise<{ id: string }>


export default function ProductPage({ params }: { params: Params }) {
  // ✅ unwrap the promise safely
  const { id } = React.use(params)
  const productId = Number.parseInt(id)
  const product = products.find((p) => p.id === productId)

  const [isDark, setIsDark] = useState(false)
  const [copied, setCopied] = useState(false)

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

  const copyToClipboard = () => {
    const url = `${window.location.origin}/product/${product?.id}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header isDark={isDark} onToggleTheme={toggleTheme} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-semibold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The product you're looking for doesn't exist.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Store
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  )

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Store</span>
          </Link>

          <div className="morphic-glass rounded-2xl p-8 md:p-12 mb-16">
            {/* Category Badge */}
            <span className="text-xs font-medium text-primary/70 bg-primary/5 px-3 py-1.5 rounded-full tracking-wide inline-block mb-6">
              {product.category}
            </span>

            {/* Product Header */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price and Action Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 pb-8 border-b border-border/30">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Price</p>
                <p className="text-3xl font-semibold text-primary">{product.price}</p>
              </div>

              <div className="flex gap-2 ml-auto">
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-small transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Try Live
                  </a>
                )}
                <a
                  href={product.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Purchase Now
                </a>
              </div>
            </div>

            {/* Share Link */}
            <div>
              <p className="text-sm text-muted-foreground mb-3">Share this product</p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${typeof window !== "undefined" ? window.location.origin : ""}/product/${product.id}`}
                  className="flex-1 px-4 py-2 bg-card/50 border border-border/30 rounded-lg text-sm text-foreground focus:outline-none"
                />
                <button
                  onClick={copyToClipboard}
                  className="p-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors"
                  title="Copy link"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-light text-foreground mb-8 tracking-tight">
                Related Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                    <ProductCard product={relatedProduct} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
