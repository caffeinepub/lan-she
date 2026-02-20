import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetProductById } from '../hooks/useQueries';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import WishlistButton from '../components/wishlist/WishlistButton';
import ReviewForm from '../components/reviews/ReviewForm';
import ReviewList from '../components/reviews/ReviewList';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel';

export default function ProductDetail() {
  const { id } = useParams({ from: '/products/$id' });
  const navigate = useNavigate();
  const productId = BigInt(id);
  const { data: product, isLoading } = useGetProductById(productId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="animate-pulse">
          <div className="mb-8 h-8 w-32 rounded bg-muted" />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="aspect-[3/4] rounded-lg bg-muted" />
            <div className="space-y-4">
              <div className="h-10 w-3/4 rounded bg-muted" />
              <div className="h-6 w-1/4 rounded bg-muted" />
              <div className="h-24 rounded bg-muted" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center lg:px-8">
        <h2 className="mb-4 font-serif text-2xl">Product not found</h2>
        <Button onClick={() => navigate({ to: '/products' })}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Collection
        </Button>
      </div>
    );
  }

  const images = product.images.length > 0 ? product.images : ['/assets/generated/product-placeholder.dim_800x1000.png'];

  return (
    <div className="container mx-auto px-4 py-12 lg:px-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/products' })}
        className="mb-8 font-serif"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Collection
      </Button>

      {/* Product Details */}
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Images */}
        <div>
          {images.length === 1 ? (
            <img
              src={images[0]}
              alt={product.name}
              className="w-full rounded-lg object-cover"
            />
          ) : (
            <Carousel className="w-full">
              <CarouselContent>
                {images.map((image, index) => (
                  <CarouselItem key={index}>
                    <img
                      src={image}
                      alt={`${product.name} - ${index + 1}`}
                      className="w-full rounded-lg object-cover"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <div className="mb-2 flex items-start justify-between">
              <h1 className="font-serif text-3xl font-light tracking-wide md:text-4xl">
                {product.name}
              </h1>
              <WishlistButton productId={product.id} />
            </div>
            <Badge variant="secondary" className="font-serif text-xs tracking-wide">
              {product.category.toUpperCase()}
            </Badge>
          </div>

          <p className="text-2xl font-light">${product.price.toFixed(2)}</p>

          <p className="leading-relaxed text-muted-foreground">{product.description}</p>

          {product.sizes.length > 0 && (
            <div>
              <h3 className="mb-2 font-serif text-sm font-medium tracking-wide">AVAILABLE SIZES</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Badge key={size} variant="outline">
                    {size}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {product.colors.length > 0 && (
            <div>
              <h3 className="mb-2 font-serif text-sm font-medium tracking-wide">AVAILABLE COLORS</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <Badge key={color} variant="outline">
                    {color}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-20">
        <h2 className="mb-8 font-serif text-2xl font-light tracking-wide">Customer Reviews</h2>
        <div className="grid gap-12 lg:grid-cols-2">
          <ReviewForm productId={product.id} />
          <ReviewList productId={product.id} />
        </div>
      </div>
    </div>
  );
}
