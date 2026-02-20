import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'elan-she'
  );

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <img
              src="/assets/generated/elan-she-logo.dim_400x120.png"
              alt="Èlan She"
              className="mb-4 h-8 w-auto"
            />
            <p className="text-sm text-muted-foreground">
              Timeless elegance, modern sophistication.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-medium tracking-wide">EXPLORE</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/products" className="transition-colors hover:text-foreground">
                  Collection
                </a>
              </li>
              <li>
                <a href="/about" className="transition-colors hover:text-foreground">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Attribution */}
          <div>
            <h3 className="mb-4 font-serif text-sm font-medium tracking-wide">CONNECT</h3>
            <p className="text-sm text-muted-foreground">
              © {currentYear} Èlan She. All rights reserved.
            </p>
            <p className="mt-4 flex items-center gap-1 text-sm text-muted-foreground">
              Built with <Heart className="h-3 w-3 fill-current text-red-500" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-colors hover:text-foreground"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
