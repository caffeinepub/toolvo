import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from '@tanstack/react-router';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../../backend';
import { useAddToCart } from '../../hooks/useQueries';
import { getProductImageUrl } from '../utils/media';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useAddToCart();
  const inStock = Number(product.inventory) > 0;
  const imageUrl = getProductImageUrl(product);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inStock) {
      addToCart.mutate({ productId: product.id, quantity: 1 });
    }
  };

  return (
    <Link to={`/products/${product.slug}`}>
      <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-square relative overflow-hidden rounded-t-lg bg-muted">
            <img
              src={imageUrl}
              alt={product.name}
              className="object-cover w-full h-full"
            />
            {!inStock && (
              <Badge variant="destructive" className="absolute top-2 right-2">
                Out of Stock
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg mb-2 line-clamp-1">{product.name}</CardTitle>
          <CardDescription className="line-clamp-2 mb-4">
            {product.description}
          </CardDescription>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">${Number(product.price)}</span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              disabled={!inStock || addToCart.isPending}
              className="gap-2"
            >
              <ShoppingCart className="h-4 w-4" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
