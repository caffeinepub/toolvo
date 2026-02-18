import { useParams, Link } from '@tanstack/react-router';
import { useProducts, useAddToCart } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { getProductImageUrl } from '../utils/media';
import { useState } from 'react';
import NotFoundPage from './NotFoundPage';

export default function ProductDetailPage() {
  const { slug } = useParams({ strict: false });
  const { data: products = [] } = useProducts();
  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.slug === slug);

  if (!product) {
    return <NotFoundPage />;
  }

  const inStock = Number(product.inventory) > 0;
  const imageUrl = getProductImageUrl(product);

  const handleAddToCart = () => {
    if (inStock) {
      addToCart.mutate({ productId: product.id, quantity });
    }
  };

  return (
    <div className="container py-12">
      <Link to="/collection">
        <Button variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Collection
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-primary">${Number(product.price)}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Availability</h3>
            {inStock ? (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                In Stock ({Number(product.inventory)} available)
              </Badge>
            ) : (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>

          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          <div className="flex gap-4">
            <input
              type="number"
              min="1"
              max={Number(product.inventory)}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 px-3 py-2 border rounded-md"
              disabled={!inStock}
            />
            <Button
              onClick={handleAddToCart}
              disabled={!inStock || addToCart.isPending}
              className="flex-1 gap-2"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Card>
          <CardHeader>
            <CardTitle>Product Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <dt className="font-semibold">Category</dt>
                <dd className="text-muted-foreground">{product.category}</dd>
              </div>
              <div>
                <dt className="font-semibold">SKU</dt>
                <dd className="text-muted-foreground">{product.id}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
