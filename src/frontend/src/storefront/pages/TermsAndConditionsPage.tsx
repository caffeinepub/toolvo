import { Card, CardContent } from '@/components/ui/card';

export default function TermsAndConditionsPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <Card>
          <CardContent className="prose prose-lg max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using the Toolvo website and services, you agree to be bound by these Terms and Conditions.
                If you do not agree with any part of these terms, you may not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Use of Service</h2>
              <p className="text-muted-foreground mb-4">You agree to use our platform only for lawful purposes and in accordance with these terms. You may not:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Use the service in any way that violates applicable laws or regulations</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the service or servers</li>
                <li>Use automated systems to access the service without permission</li>
                <li>Impersonate another person or entity</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Product Information</h2>
              <p className="text-muted-foreground">
                We strive to provide accurate product descriptions, images, and pricing. However, we do not warrant that
                product descriptions or other content is accurate, complete, or error-free. We reserve the right to correct
                any errors and update information at any time without prior notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Orders and Payment</h2>
              <p className="text-muted-foreground">
                All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order
                for any reason. Payment must be received before order processing. Prices are subject to change without notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
              <p className="text-muted-foreground">
                All content on this website, including text, graphics, logos, images, and software, is the property of
                Toolvo or its content suppliers and is protected by intellectual property laws. You may not reproduce,
                distribute, or create derivative works without our express written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the fullest extent permitted by law, Toolvo shall not be liable for any indirect, incidental, special,
                consequential, or punitive damages arising out of or related to your use of the service. Our total liability
                shall not exceed the amount paid by you for the products or services in question.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms and Conditions are governed by and construed in accordance with applicable laws. Any disputes
                shall be resolved in the appropriate courts.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting
                to the website. Your continued use of the service after changes constitutes acceptance of the modified terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms and Conditions, please contact us at legal@toolvo.com or through our contact page.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
