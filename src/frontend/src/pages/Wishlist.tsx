import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useWishlist } from '../hooks/useWishlist';
import { useGetProductById } from '../hooks/useQueries';
import ProductCard from '../components/products/ProductCard';
import { Heart } from 'lucide-react';

function WishlistProduct({ productId }: { productId: bigint }) {
  const { data: product } = useGetProductById(productId);

  if (!product) return null;

  return <ProductCard product={product} />;
}

export default function Wishlist() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { wishlist, isLoading } = useWishlist();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    navigate({ to: '/' });
    return null;
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 lg:px-8">
        <div className="animate-pulse space-y-8">
          <div className="h-10 w-48 rounded bg-muted" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-lg bg-muted" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const hasItems = wishlist && wishlist.length > 0;

  return (
    <div className="container mx-auto px-4 py-20 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 font-serif text-3xl font-light tracking-wide md:text-4xl">
          Your Wishlist
        </h1>
        <p className="text-muted-foreground">
          {hasItems ? `${wishlist.length} ${wishlist.length === 1 ? 'item' : 'items'} saved` : 'No items saved yet'}
        </p>
      </div>

      {hasItems ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlist.map((productId) => (
            <WishlistProduct key={productId.toString()} productId={productId} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <Heart className="mx-auto mb-4 h-16 w-16 text-muted-foreground/50" />
          <h2 className="mb-2 font-serif text-xl font-light">Your wishlist is empty</h2>
          <p className="mb-6 text-muted-foreground">
            Start adding items you love to your wishlist
          </p>
          <button
            onClick={() => navigate({ to: '/products' })}
            className="font-serif text-sm tracking-wide underline underline-offset-4 transition-colors hover:text-primary"
          >
            Explore Collection
          </button>
        </div>
      )}
    </div>
  );
}
