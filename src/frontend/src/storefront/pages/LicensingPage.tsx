import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

export default function LicensingPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Licensing</h1>
          <p className="text-muted-foreground">
            Learn about usage rights for the Toolvo Webflow Ecommerce Website Template
          </p>
        </div>

        <Card>
          <CardContent className="prose prose-lg max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Template License</h2>
              <p className="text-muted-foreground">
                The Toolvo template is designed for hardware shops, tool stores, and equipment sellers. This license
                grants you the right to use the template for your business purposes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Permitted Uses</h2>
              <p className="text-muted-foreground mb-4">You are permitted to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Use the template for a single commercial website</li>
                <li>Modify and customize the template to fit your needs</li>
                <li>Use the template for client projects (with appropriate license)</li>
                <li>Create derivative works based on the template</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Prohibited Uses</h2>
              <p className="text-muted-foreground mb-4">You may not:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Redistribute or resell the template</li>
                <li>Use the template to create competing template products</li>
                <li>Remove or modify copyright notices</li>
                <li>Claim the template as your own original work</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Support and Updates</h2>
              <p className="text-muted-foreground">
                Template support includes documentation and basic troubleshooting assistance. Updates may be provided
                periodically to improve functionality and fix issues. Support does not include custom development or
                extensive modifications.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Third-Party Assets</h2>
              <p className="text-muted-foreground">
                This template may include third-party assets such as fonts, icons, or images. These assets are subject
                to their own licenses and terms of use. Please review the documentation for specific attribution requirements.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Warranty Disclaimer</h2>
              <p className="text-muted-foreground">
                The template is provided "as is" without warranty of any kind. We do not guarantee that the template will
                be error-free or meet your specific requirements. Use of the template is at your own risk.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Questions?</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions about licensing or need clarification on permitted uses, please don't hesitate to contact us.
              </p>
              <Link to="/contact">
                <Button>Contact Support</Button>
              </Link>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
