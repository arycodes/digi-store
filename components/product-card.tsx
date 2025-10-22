"use client"

import { ArrowUpRight, Folder , Box, BookOpen, Layers, FileText, Server ,Palette} from "lucide-react"

interface Product {
  id: number
  name: string
  description: string
  price: string
  purchaseUrl: string
  category: string
}

interface ProductCardProps {
  product: Product
  isClickable?: boolean
}

// Map categories to icons
const categoryIcons: Record<string, React.ComponentType<any>> = {
  Design: Palette,
  Development: Box,
  Education: BookOpen,
  API: Server,
  Icons: Layers,
  Templates: FileText,
}

export default function ProductCard({ product, isClickable = true }: ProductCardProps) {
  // Pick icon based on category (fallback to Copy if category not found)
  const ProductIcon = categoryIcons[product.category] || Folder

  const content = (
    <div className="h-full morphic-glass rounded-2xl p-6 hover:shadow-lg transition-all duration-500 flex flex-col hover:backdrop-blur-md">
      {/* Icon and Category */}
      <div className="flex items-start justify-between mb-5">
        <div className="text-primary/60 group-hover:text-primary transition-colors duration-300">
          <ProductIcon size={40} />
        </div>
        <span className="text-xs font-medium text-primary/70 bg-primary/5 px-3 py-1.5 rounded-full tracking-wide">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-5 border-t border-border/30">
        <span className="text-base font-semibold text-primary">{product.price}</span>
        <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all duration-300">
          <span className="text-xs font-medium uppercase tracking-wider">{isClickable ? "View" : "Buy"}</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </div>
  )

  return <div className="group block h-full">{content}</div>
}
