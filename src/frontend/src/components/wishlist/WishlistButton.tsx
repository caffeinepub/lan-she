import { Heart } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useWishlist } from '../../hooks/useWishlist';
import type { ProductId } from '../../backend';
import { Button } from '../ui/button';
import { toast } from 'sonner';

interface WishlistButtonProps {
  productId: ProductId;
}

export default function WishlistButton({ productId }: WishlistButtonProps) {
  const { identity, login } = useInternetIdentity();
  const { isInWishlist, toggleWishlist, isToggling } = useWishlist();

  const isAuthenticated = !!identity;
  const inWishlist = isInWishlist(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info('Please log in to add items to your wishlist');
      login();
      return;
    }

    toggleWishlist(productId);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      disabled={isToggling}
      className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
    >
      <Heart
        className={`h-5 w-5 transition-colors ${
          inWishlist ? 'fill-current text-red-500' : 'text-foreground'
        }`}
      />
    </Button>
  );
}
