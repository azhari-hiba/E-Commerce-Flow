import { Link } from "wouter";
import { type Product } from "@shared/schema";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images[0] || "https://placehold.co/600x800?text=No+Image";

  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <Card className="h-full border-none shadow-none bg-transparent overflow-hidden transition-all duration-300 hover:-translate-y-1">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary/20">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Quick Action Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white text-foreground font-medium backdrop-blur-sm">
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
          
          {!product.inStock && (
            <div className="absolute top-3 right-3 bg-neutral-900/80 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
              Out of Stock
            </div>
          )}
        </div>

        <CardContent className="pt-4 px-1">
          <div className="flex justify-between items-start gap-2">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
              <h3 className="font-heading text-lg leading-tight group-hover:text-primary transition-colors">
                {product.name}
              </h3>
            </div>
            <span className="font-bold text-lg whitespace-nowrap">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
