import { useRoute } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { useCart } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Loader2, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function ProductDetails() {
  const [, params] = useRoute("/products/:id");
  const id = params ? parseInt(params.id) : 0;
  
  const { data: product, isLoading } = useProduct(id);
  const { addItem, setOpen } = useCart();
  const { toast } = useToast();

  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  if (isLoading) {
    return (
      <div className="h-[80vh] flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!selectedColor) {
      toast({ title: "Please select a color", variant: "destructive" });
      return;
    }
    if (!selectedSize) {
      toast({ title: "Please select a size", variant: "destructive" });
      return;
    }

    addItem({
      product,
      quantity,
      selectedColor,
      selectedSize,
    });
    
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-secondary/30 shadow-sm relative">
              <img
                src={product.images[mainImageIndex] || "https://placehold.co/600x800?text=No+Image"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {!product.inStock && (
                 <div className="absolute top-4 right-4 bg-black/80 text-white px-4 py-2 rounded-full backdrop-blur-md">
                   Out of Stock
                 </div>
              )}
            </div>
            
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImageIndex(idx)}
                    className={cn(
                      "relative h-24 w-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all",
                      mainImageIndex === idx ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col pt-4">
            <div className="mb-8 border-b pb-8">
              <span className="text-sm uppercase tracking-wider text-muted-foreground mb-2 block">{product.category}</span>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 text-foreground">{product.name}</h1>
              <div className="text-3xl font-semibold text-primary">
                ${Number(product.price).toFixed(2)}
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              {product.description}
            </p>

            <div className="space-y-8">
              {/* Colors */}
              <div>
                <h3 className="font-medium mb-3">Select Color: <span className="text-muted-foreground font-normal">{selectedColor}</span></h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "px-4 py-2 rounded-full border text-sm transition-all",
                        selectedColor === color 
                          ? "border-primary bg-primary/10 text-primary font-medium" 
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="font-medium mb-3">Select Size: <span className="text-muted-foreground font-normal">{selectedSize}</span></h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "w-12 h-12 rounded-full border flex items-center justify-center text-sm transition-all",
                        selectedSize === size 
                          ? "border-primary bg-primary text-primary-foreground font-bold shadow-md" 
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="font-medium mb-3">Quantity</h3>
                <div className="flex items-center w-32 border rounded-full p-1 bg-secondary/20">
                  <button
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4">
                <Button 
                  size="lg" 
                  className="w-full h-14 text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  {product.inStock ? (
                    <>
                      <ShoppingBag className="mr-2 h-5 w-5" />
                      Add to Cart - ${(Number(product.price) * quantity).toFixed(2)}
                    </>
                  ) : (
                    "Out of Stock"
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
