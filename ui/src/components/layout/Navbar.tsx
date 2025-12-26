import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, ChevronDown, Leaf } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", path: "/" },
  {
    name: "About",
    path: "/about",
    children: [
      { name: "Our Story", path: "/about" },
      { name: "Health Benefits", path: "/health-benefits" },
    ],
  },
  { name: "Products", path: "/products" },
  { name: "Contact", path: "/contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-40 glass-effect">
        <nav className="container-custom">
          {/* Logo Section */}
          <div className="flex justify-center py-4 border-b border-border/50">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Leaf className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold text-primary">
                  Luna Herb
                </span>
                <span className="text-xs text-muted-foreground tracking-widest uppercase">
                  Natural Wellness
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center py-3 gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger className="nav-link flex items-center gap-1 font-medium">
                    {link.name}
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="center"
                    className="bg-card border-border"
                  >
                    {link.children.map((child) => (
                      <DropdownMenuItem key={child.path} asChild>
                        <Link
                          to={child.path}
                          className={cn(
                            "cursor-pointer",
                            isActive(child.path) && "text-primary font-medium"
                          )}
                        >
                          {child.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "nav-link font-medium",
                    isActive(link.path) && "text-primary after:scale-x-100"
                  )}
                >
                  {link.name}
                </Link>
              )
            )}

            {/* Cart Button - Desktop */}
            <Button
              variant="ghost"
              size="icon"
              className="relative ml-4"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                  {totalItems}
                </span>
              )}
            </Button>

            {/* Admin Link */}
            <Link to="/admin/login">
              <Button variant="outline" size="sm" className="ml-2">
                Admin
              </Button>
            </Link>
          </div>

          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between py-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Menu Overlay & Content */}
      <div
        className={cn(
          "fixed inset-0 z-50 h-screen bg-background/90 backdrop-blur-sm lg:hidden transition-opacity duration-300 flex flex-col",
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-primary">
              Luna Herb
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {navLinks.map((link, index) =>
            link.children ? (
              <div key={link.name} className="space-y-2">
                <p className="font-medium text-muted-foreground px-2">
                  {link.name}
                </p>
                {link.children.map((child) => (
                  <Link
                    key={child.path}
                    to={child.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "block px-4 py-2 rounded-lg transition-colors",
                      isActive(child.path)
                        ? "bg-primary/10 text-primary font-medium"
                        : "hover:bg-muted"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-3 rounded-lg transition-colors font-medium",
                  isActive(link.path)
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-muted"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </Link>
            )
          )}

          <div className="pt-4 border-t border-border mt-4">
            <Link to="/admin/login" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full">
                Admin Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
