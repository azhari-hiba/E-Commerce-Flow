import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-store";
import { useAuth } from "@/hooks/use-auth";
import CartDrawer from "./CartDrawer";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [location] = useLocation();
  const { items, toggleCart } = useCart();
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop All" },
    { href: "/products?category=Abayas", label: "Abayas" },
    { href: "/products?category=Khimars", label: "Khimars" },
    { href: "/products?category=Sets", label: "Sets" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-border/40 transition-all duration-300">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Mobile Menu Trigger */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col gap-6 mt-10">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading text-primary mb-4">
                Veiledhayati
              </Link>
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    location === link.href ? "text-primary" : "text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <Link 
                  href="/admin" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary"
                >
                  Admin Dashboard
                </Link>
              )}
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="text-3xl font-heading font-bold text-foreground hover:text-primary transition-colors cursor-pointer">
          Veiledhayati
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm uppercase tracking-wider font-medium hover:text-primary transition-colors relative group",
                location === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                location === link.href ? "w-full" : ""
              )} />
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2">
          {user ? (
            <Link href="/admin">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/api/login">
               <Button variant="ghost" size="icon" className="hidden md:flex text-muted-foreground hover:text-primary">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          )}

          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={toggleCart}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold animate-in zoom-in">
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>
      </div>
      
      <CartDrawer />
    </nav>
  );
}
