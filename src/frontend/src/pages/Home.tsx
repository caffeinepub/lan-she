import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <img
          src="/assets/generated/hero-banner.dim_1920x600.png"
          alt="Èlan She Collection"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-background/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-6 font-serif text-5xl font-light tracking-wide text-foreground md:text-7xl">
              Timeless Elegance
            </h1>
            <p className="mb-8 text-lg text-foreground/90 md:text-xl">
              Discover designer pieces that define sophistication
            </p>
            <Link to="/products">
              <Button size="lg" className="font-serif tracking-wide">
                Explore Collection <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-4 py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="text-center">
            <h3 className="mb-3 font-serif text-xl font-medium tracking-wide">CURATED DESIGNS</h3>
            <p className="text-sm text-muted-foreground">
              Each piece is carefully selected to embody modern sophistication and timeless style.
            </p>
          </div>
          <div className="text-center">
            <h3 className="mb-3 font-serif text-xl font-medium tracking-wide">EXCEPTIONAL QUALITY</h3>
            <p className="text-sm text-muted-foreground">
              Premium materials and meticulous craftsmanship in every garment we create.
            </p>
          </div>
          <div className="text-center">
            <h3 className="mb-3 font-serif text-xl font-medium tracking-wide">PERSONAL STYLE</h3>
            <p className="text-sm text-muted-foreground">
              Express your individuality with pieces that complement your unique aesthetic.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-light tracking-wide md:text-4xl">
            Begin Your Journey
          </h2>
          <p className="mb-8 text-muted-foreground">
            Explore our latest collection and find pieces that speak to you
          </p>
          <Link to="/products">
            <Button variant="outline" size="lg" className="font-serif tracking-wide">
              View Collection
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
