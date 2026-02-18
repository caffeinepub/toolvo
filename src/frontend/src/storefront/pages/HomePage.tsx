import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { useProducts, useBlogPosts } from '../../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Package, Truck, Shield, Star } from 'lucide-react';

export default function HomePage() {
  const { data: products = [] } = useProducts();
  const { data: blogPosts = [] } = useBlogPosts();

  const featuredProducts = products.slice(0, 6);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div className="flex flex-col">
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/assets/generated/hero-workbench.dim_1920x900.png)' }}
        />
        <div className="relative z-10 container text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Professional Tools for Every Project
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive collection of high-quality tools and equipment for professionals and DIY enthusiasts
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/collection">
              <Button size="lg" className="gap-2">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Package className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Wide Selection</CardTitle>
                <CardDescription>
                  Thousands of quality tools from trusted brands
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Truck className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Fast Shipping</CardTitle>
                <CardDescription>
                  Quick delivery to get your projects started
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Quality Guaranteed</CardTitle>
                <CardDescription>
                  All products backed by our satisfaction guarantee
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground">Check out our most popular tools</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/collection">
              <Button size="lg" variant="outline">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <CardDescription>
                    "Excellent quality tools and fast shipping. Highly recommend Toolvo for all your tool needs!"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">Customer {i}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="py-16">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Latest from Our Blog</h2>
              <p className="text-muted-foreground">Tips, guides, and industry insights</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <Link key={post.id} to={`/blogs/${post.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                      <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/blogs">
                <Button size="lg" variant="outline">
                  Read More Articles
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
