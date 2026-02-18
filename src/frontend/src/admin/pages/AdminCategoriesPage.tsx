import { useProducts } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminCategoriesPage() {
  const { data: products = [] } = useProducts();

  const categoryStats = products.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = { count: 0, totalInventory: 0 };
    }
    acc[category].count++;
    acc[category].totalInventory += Number(product.inventory);
    return acc;
  }, {} as Record<string, { count: number; totalInventory: number }>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Categories</h1>
        <p className="text-muted-foreground">Overview of product categories</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(categoryStats).map(([category, stats]) => (
          <Card key={category}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {category}
                <Badge>{stats.count}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Total Inventory: {stats.totalInventory}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {Object.keys(categoryStats).length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">No categories found. Add products to see categories.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
