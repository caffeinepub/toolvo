import { useParams, useNavigate } from '@tanstack/react-router';
import { useOrder, useProducts } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function AdminOrderDetailPage() {
  const { id } = useParams({ strict: false });
  const navigate = useNavigate();
  const { data: order } = useOrder(id || '');
  const { data: products = [] } = useProducts();

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Order not found</p>
      </div>
    );
  }

  const orderItems = order.items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...item, product };
  });

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate({ to: '/admin/orders' })} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Orders
      </Button>

      <div>
        <h1 className="text-3xl font-bold">Order {order.id}</h1>
        <p className="text-muted-foreground">Order details and items</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{order.customerName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Shipping Address</p>
              <p className="font-medium whitespace-pre-line">{order.customerAddress}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Items</span>
              <span className="font-medium">{order.items.length}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${Number(order.total)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orderItems.map((item, index) => (
              <div key={index} className="flex justify-between items-center border-b pb-4 last:border-0">
                <div>
                  <p className="font-medium">{item.product?.name || 'Unknown Product'}</p>
                  <p className="text-sm text-muted-foreground">Quantity: {Number(item.quantity)}</p>
                </div>
                <p className="font-medium">
                  ${item.product ? Number(item.product.price) * Number(item.quantity) : 0}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
