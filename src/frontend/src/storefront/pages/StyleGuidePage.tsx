import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function StyleGuidePage() {
  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Toolvo Style Guide</h1>
          <p className="text-xl text-muted-foreground">
            Design system for the Toolvo ecommerce template
          </p>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold mb-6">Typography</h2>
            <Card>
              <CardContent className="p-8 space-y-4">
                <div>
                  <h1 className="text-4xl font-bold">Heading 1</h1>
                  <p className="text-sm text-muted-foreground">text-4xl font-bold</p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">Heading 2</h2>
                  <p className="text-sm text-muted-foreground">text-3xl font-bold</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Heading 3</h3>
                  <p className="text-sm text-muted-foreground">text-2xl font-bold</p>
                </div>
                <div>
                  <p className="text-lg">Body Large - The quick brown fox jumps over the lazy dog</p>
                  <p className="text-sm text-muted-foreground">text-lg</p>
                </div>
                <div>
                  <p>Body Regular - The quick brown fox jumps over the lazy dog</p>
                  <p className="text-sm text-muted-foreground">text-base</p>
                </div>
                <div>
                  <p className="text-sm">Body Small - The quick brown fox jumps over the lazy dog</p>
                  <p className="text-sm text-muted-foreground">text-sm</p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6">Buttons</h2>
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-wrap gap-4">
                  <Button>Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                  <Button variant="destructive">Destructive Button</Button>
                  <Button disabled>Disabled Button</Button>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6">Badges</h2>
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-wrap gap-4">
                  <Badge>Default Badge</Badge>
                  <Badge variant="secondary">Secondary Badge</Badge>
                  <Badge variant="outline">Outline Badge</Badge>
                  <Badge variant="destructive">Destructive Badge</Badge>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6">Form Elements</h2>
            <Card>
              <CardContent className="p-8 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Input Field</label>
                  <Input placeholder="Enter text..." />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Disabled Input</label>
                  <Input placeholder="Disabled" disabled />
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6">Alerts</h2>
            <Card>
              <CardContent className="p-8 space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Default Alert</AlertTitle>
                  <AlertDescription>This is a default alert message.</AlertDescription>
                </Alert>
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error Alert</AlertTitle>
                  <AlertDescription>This is an error alert message.</AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6">Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Card content goes here with some descriptive text.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Card content goes here with some descriptive text.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Card content goes here with some descriptive text.</p>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
