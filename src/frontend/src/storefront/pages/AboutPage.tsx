import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Target, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">About Toolvo</h1>
          <p className="text-xl text-muted-foreground">
            Your trusted partner for professional tools and equipment
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-muted-foreground">
            Toolvo is dedicated to providing hardware shops, tool stores, and equipment sellers with a modern,
            easy-to-use ecommerce platform. We understand the unique needs of the tools and equipment industry,
            and we've built our platform to help you showcase your products and boost sales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <Target className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To empower tool retailers with cutting-edge ecommerce solutions that drive growth and customer satisfaction.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Award className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Quality First</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We partner with the best brands to ensure every product meets the highest standards of quality and durability.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Customer Focus</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our dedicated support team is here to help you succeed, from setup to ongoing optimization.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Our Story</CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <p className="text-muted-foreground">
              Founded with a vision to revolutionize the tools and equipment industry, Toolvo combines decades
              of industry expertise with modern technology. We've helped hundreds of businesses transform their
              online presence and reach new customers.
            </p>
            <p className="text-muted-foreground mt-4">
              Whether you're a small local shop or a large distributor, Toolvo provides the tools you need to
              compete in today's digital marketplace. Our platform is built for ease of use, scalability, and
              performance.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
