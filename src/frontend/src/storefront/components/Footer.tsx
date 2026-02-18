import { Link } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'toolvo-app');

  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Toolvo</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted source for quality tools and equipment.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/collection" className="text-muted-foreground hover:text-foreground">All Products</Link></li>
              <li><Link to="/category/hand-tools" className="text-muted-foreground hover:text-foreground">Hand Tools</Link></li>
              <li><Link to="/category/electrical" className="text-muted-foreground hover:text-foreground">Electrical</Link></li>
              <li><Link to="/category/automotive" className="text-muted-foreground hover:text-foreground">Automotive</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
              <li><Link to="/blogs" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link to="/return-policy" className="text-muted-foreground hover:text-foreground">Return Policy</Link></li>
              <li><Link to="/terms-conditions" className="text-muted-foreground hover:text-foreground">Terms & Conditions</Link></li>
              <li><Link to="/licensing" className="text-muted-foreground hover:text-foreground">Licensing</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            © {currentYear} Toolvo. Built with <Heart className="h-4 w-4 text-red-500 fill-current" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
