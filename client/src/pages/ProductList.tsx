import { useLocation } from "wouter";
import { useProducts } from "@/hooks/use-products";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductList() {
  const [location, setLocation] = useLocation();
  
  // Parse query params manually since wouter's hook is simple
  const searchParams = new URLSearchParams(window.location.search);
  const category = searchParams.get("category");

  const { data: products, isLoading } = useProducts(category || undefined);

  const categories = ["All", "Abayas", "Khimars", "Sets"];

  const handleCategoryChange = (cat: string) => {
    if (cat === "All") {
      setLocation("/products");
    } else {
      setLocation(`/products?category=${cat}`);
    }
  };

  const currentCategory = category || "All";

  return (
    <div className="min-h-screen bg-background pt-10 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl font-bold mb-6">
            {currentCategory === "All" ? "Our Collection" : currentCategory}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our curated selection of modest fashion pieces, designed with elegance and comfort in mind.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={currentCategory === cat ? "default" : "outline"}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "rounded-full px-6 min-w-[100px]",
                currentCategory === cat ? "shadow-lg shadow-primary/25" : "bg-white"
              )}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : products?.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl font-heading mb-4">No products found</h3>
            <p className="text-muted-foreground">Try selecting a different category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
