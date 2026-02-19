import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/use-products";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, Star, Truck, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  
  // Get latest 4 products for featured section
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-secondary/30">
        <div className="absolute inset-0 z-0">
           {/* Unsplash image of modest fashion / floral aesthetic */}
          <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
        </div>

        <div className="container relative z-10 h-full flex flex-col justify-center px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="font-script text-3xl md:text-5xl text-primary block mb-4">
              Modesty meets Elegance
            </span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight mb-6">
              Be Bold, <br/> Be <span className="text-primary/80 italic">Beautiful</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Discover our exclusive collection of premium Abayas, Khimars, and modest sets designed for the modern woman.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
                  Shop Collection
                </Button>
              </Link>
              <Link href="/products?category=Abayas">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full bg-white/50 backdrop-blur-sm border-primary/20 hover:bg-white hover:-translate-y-1 transition-all">
                  View Abayas <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold mb-4">Shop by Category</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Abayas", image: "https://images.unsplash.com/photo-1550614000-4b9519e00664?w=800&q=80", link: "/products?category=Abayas" },
              { name: "Khimars", image: "https://images.unsplash.com/photo-1585853245084-3c6628b05615?w=800&q=80", link: "/products?category=Khimars" },
              { name: "Matching Sets", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80", link: "/products?category=Sets" }
            ].map((cat) => (
              <Link key={cat.name} href={cat.link} className="group relative h-[400px] overflow-hidden rounded-2xl cursor-pointer shadow-md">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm px-8 py-4 rounded-xl shadow-lg transform transition-transform group-hover:-translate-y-2">
                    <h3 className="font-heading text-2xl font-bold text-foreground">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-heading text-4xl font-bold mb-2">New Arrivals</h2>
              <p className="text-muted-foreground">The latest additions to our collection.</p>
            </div>
            <Link href="/products">
              <Button variant="link" className="text-primary text-lg">See All Products &rarr;</Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-[400px] bg-gray-100 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features / Trust */}
      <section className="py-16 border-t border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4 text-primary">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Cash on delivery available across Morocco.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4 text-primary">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">Hand-picked fabrics for comfort and elegance.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4 text-primary">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">5-Star Reviews</h3>
              <p className="text-muted-foreground">Loved by hundreds of happy customers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
