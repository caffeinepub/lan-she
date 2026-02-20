import { Link } from '@tanstack/react-router';
import type { Product } from '../../backend';
import { Badge } from '../ui/badge';
import WishlistButton from '../wishlist/WishlistButton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images.length > 0 
    ? product.images[0] 
    : '/assets/generated/product-placeholder.dim_800x1000.png';

  return (
    <Link
      to="/products/$id"
      params={{ id: product.id.toString() }}
      className="group relative block overflow-hidden rounded-lg transition-transform hover:scale-[1.02]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3">
          <WishlistButton productId={product.id} />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg font-light tracking-wide">{product.name}</h3>
          <Badge variant="secondary" className="shrink-0 font-serif text-xs tracking-wide">
            {product.category.toUpperCase()}
          </Badge>
        </div>
        <p className="text-lg font-light">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
