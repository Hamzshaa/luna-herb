import { useState } from 'react';
import { Eye, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  view?: 'grid' | 'list';
}

export const ProductCard = ({ product, view = 'grid' }: ProductCardProps) => {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setIsCartOpen(true);
  };

  if (view === 'list') {
    return (
      <>
        <div className="card-product flex gap-6 p-4">
          <div className="relative w-40 h-40 flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl"
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-foreground/50 rounded-xl flex items-center justify-center">
                <Badge variant="secondary" className="text-sm">Out of Stock</Badge>
              </div>
            )}
            {product.originalPrice && (
              <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground">
                Sale
              </Badge>
            )}
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <Badge variant="outline" className="mb-2">{product.category}</Badge>
              <h3 className="font-display text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-muted-foreground mb-3">{product.shortDescription}</p>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-4 h-4',
                        i < Math.floor(product.rating)
                          ? 'text-accent fill-accent'
                          : 'text-muted-foreground/30'
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsQuickViewOpen(true)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Quick View
                </Button>
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-golden"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>

        <QuickViewDialog
          product={product}
          open={isQuickViewOpen}
          onOpenChange={setIsQuickViewOpen}
          onAddToCart={handleAddToCart}
        />
      </>
    );
  }

  return (
    <>
      <div className="card-product group">
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Button
              variant="secondary"
              size="icon"
              className="w-12 h-12 rounded-full"
              onClick={() => setIsQuickViewOpen(true)}
            >
              <Eye className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              className="w-12 h-12 rounded-full bg-accent hover:bg-accent/90"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {!product.inStock && (
              <Badge variant="secondary">Out of Stock</Badge>
            )}
            {product.originalPrice && (
              <Badge className="bg-destructive text-destructive-foreground">Sale</Badge>
            )}
            {product.featured && product.inStock && !product.originalPrice && (
              <Badge className="bg-primary text-primary-foreground">Featured</Badge>
            )}
          </div>
        </div>

        <div className="p-4">
          <Badge variant="outline" className="mb-2 text-xs">{product.category}</Badge>
          <h3 className="font-display text-lg font-semibold mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.shortDescription}</p>
          
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'w-3.5 h-3.5',
                    i < Math.floor(product.rating)
                      ? 'text-accent fill-accent'
                      : 'text-muted-foreground/30'
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>

      <QuickViewDialog
        product={product}
        open={isQuickViewOpen}
        onOpenChange={setIsQuickViewOpen}
        onAddToCart={handleAddToCart}
      />
    </>
  );
};

const QuickViewDialog = ({ 
  product, 
  open, 
  onOpenChange,
  onAddToCart 
}: { 
  product: Product; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onAddToCart: () => void;
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{product.name}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-xl"
            />
          </div>

          <div className="space-y-4">
            <Badge variant="outline">{product.category}</Badge>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-4 h-4',
                      i < Math.floor(product.rating)
                        ? 'text-accent fill-accent'
                        : 'text-muted-foreground/30'
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            <div className="space-y-2">
              <h4 className="font-semibold">Benefits:</h4>
              <ul className="space-y-1">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm">
              {product.inStock ? (
                <span className="text-primary font-medium">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="text-destructive font-medium">Out of Stock</span>
              )}
            </div>

            <Button
              className="w-full btn-golden"
              onClick={() => {
                onAddToCart();
                onOpenChange(false);
              }}
              disabled={!product.inStock}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
