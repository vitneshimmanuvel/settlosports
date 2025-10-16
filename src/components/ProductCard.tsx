import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'mens':
        return 'bg-primary text-primary-foreground';
      case 'womens':
        return 'bg-secondary text-secondary-foreground';
      case 'kids':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <Badge
          className={`absolute right-2 top-2 ${getCategoryColor(product.category)}`}
        >
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="mb-2 font-semibold text-foreground">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            onClick={() => onAddToCart(product)}
            className="gap-2 bg-primary hover:bg-primary/90"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
