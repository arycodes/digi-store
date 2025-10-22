"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import ProductCard from "./product-card"
import SearchBar from "./search-bar"
import { products } from "@/app/Assets/products"

export default function ProductGrid() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products

    const query = searchQuery.toLowerCase()
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query),
    )
  }, [searchQuery])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight">Digital Products</h2>
        <p className="text-base text-muted-foreground font-light mb-8">Curated resources to elevate your projects</p>
        <SearchBar onSearch={setSearchQuery} />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No products found matching "{searchQuery}"</p>
          <button
            onClick={() => setSearchQuery("")}
            className="mt-4 px-6 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
