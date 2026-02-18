import { useParams } from '@tanstack/react-router';
import { useProductsByCategory } from '../../hooks/useQueries';
import ProductCard from '../components/ProductCard';

const categoryNames: Record<string, string> = {
  'hand-tools': 'Hand Tools',
  'electrical': 'Electrical',
  'automotive': 'Automotive',
  'accessories': 'Accessories',
};

export default function CategoryPage() {
  const { category } = useParams({ strict: false });
  const categoryKey = category || '';
  const categoryName = categoryNames[categoryKey] || categoryKey;
  
  const { data: products = [], isLoading } = useProductsByCategory(categoryName);

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{categoryName}</h1>
        <p className="text-muted-foreground">
          Explore our selection of {categoryName.toLowerCase()}
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {!isLoading && products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found in this category</p>
        </div>
      )}
    </div>
  );
}
