import { Card, CardContent } from '@/components/ui/card';

export default function ReturnPolicyPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Return Policy</h1>
          <p className="text-muted-foreground">Our commitment to customer satisfaction</p>
        </div>

        <Card>
          <CardContent className="prose prose-lg max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">30-Day Return Guarantee</h2>
              <p className="text-muted-foreground">
                We stand behind the quality of our products. If you're not completely satisfied with your purchase,
                you may return it within 30 days of delivery for a full refund or exchange.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Return Eligibility</h2>
              <p className="text-muted-foreground mb-4">To be eligible for a return, items must:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Be in original, unused condition</li>
                <li>Include all original packaging and accessories</li>
                <li>Have proof of purchase (order number or receipt)</li>
                <li>Not be damaged due to misuse or improper handling</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Non-Returnable Items</h2>
              <p className="text-muted-foreground mb-4">The following items cannot be returned:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Custom or personalized products</li>
                <li>Items marked as final sale</li>
                <li>Opened consumables or safety equipment</li>
                <li>Products damaged after delivery</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">How to Initiate a Return</h2>
              <ol className="list-decimal pl-6 text-muted-foreground space-y-2">
                <li>Contact our customer service team at returns@toolvo.com</li>
                <li>Provide your order number and reason for return</li>
                <li>Receive a return authorization number (RMA)</li>
                <li>Pack the item securely with all original materials</li>
                <li>Ship to the address provided with your RMA</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Refund Processing</h2>
              <p className="text-muted-foreground">
                Once we receive and inspect your return, we'll process your refund within 5-7 business days.
                Refunds will be issued to the original payment method. Shipping costs are non-refundable unless
                the return is due to our error.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Exchanges</h2>
              <p className="text-muted-foreground">
                If you need to exchange an item for a different size, color, or model, please contact us to arrange
                the exchange. We'll ship the replacement item once we receive your return.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
