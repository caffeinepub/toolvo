import { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useProduct, useCreateProduct, useUpdateProduct } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import type { Product } from '../../backend';

const categories = ['Hand Tools', 'Electrical', 'Automotive', 'Accessories'];

export default function AdminProductEditorPage() {
  const { id } = useParams({ strict: false });
  const navigate = useNavigate();
  const isNew = id === 'new';
  
  const { data: existingProduct } = useProduct(isNew ? '' : id || '');
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    slug: '',
    description: '',
    price: '',
    inventory: '',
    category: 'Hand Tools',
    externalImageUrl: '',
  });

  useEffect(() => {
    if (existingProduct && !isNew) {
      setFormData({
        id: existingProduct.id,
        name: existingProduct.name,
        slug: existingProduct.slug,
        description: existingProduct.description,
        price: Number(existingProduct.price).toString(),
        inventory: Number(existingProduct.inventory).toString(),
        category: existingProduct.category,
        externalImageUrl: existingProduct.externalImageUrl || '',
      });
    }
  }, [existingProduct, isNew]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const product: Product = {
      id: isNew ? formData.slug : formData.id,
      name: formData.name,
      slug: formData.slug,
      description: formData.description,
      price: BigInt(parseInt(formData.price) || 0),
      inventory: BigInt(parseInt(formData.inventory) || 0),
      category: formData.category,
      externalImageUrl: formData.externalImageUrl || undefined,
    };

    try {
      if (isNew) {
        await createProduct.mutateAsync(product);
      } else {
        await updateProduct.mutateAsync(product);
      }
      navigate({ to: '/admin/products' });
    } catch (error) {
      console.error('Failed to save product:', error);
    }
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate({ to: '/admin/products' })} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Button>

      <div>
        <h1 className="text-3xl font-bold">{isNew ? 'Add Product' : 'Edit Product'}</h1>
        <p className="text-muted-foreground">
          {isNew ? 'Create a new product' : 'Update product information'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Product Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Product Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  required
                  disabled={!isNew}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="inventory">Inventory</Label>
                <Input
                  id="inventory"
                  type="number"
                  value={formData.inventory}
                  onChange={(e) => setFormData({ ...formData, inventory: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="imageUrl">Image URL (optional)</Label>
              <Input
                id="imageUrl"
                type="url"
                value={formData.externalImageUrl}
                onChange={(e) => setFormData({ ...formData, externalImageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={createProduct.isPending || updateProduct.isPending}>
                {isNew ? 'Create Product' : 'Update Product'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: '/admin/products' })}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
