import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ProductId } from '../backend';

export function useWishlist() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const wishlistQuery = useQuery<bigint[] | null>({
    queryKey: ['wishlist'],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getWishlist();
      return result ? Array.from(result) : null;
    },
    enabled: !!actor && !isFetching,
  });

  const toggleMutation = useMutation({
    mutationFn: async (productId: ProductId) => {
      if (!actor) throw new Error('Actor not available');
      return actor.toggleWishlist(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });

  const isInWishlist = (productId: ProductId): boolean => {
    if (!wishlistQuery.data) return false;
    return wishlistQuery.data.some((id) => id === productId);
  };

  return {
    wishlist: wishlistQuery.data,
    isLoading: wishlistQuery.isLoading,
    toggleWishlist: toggleMutation.mutate,
    isToggling: toggleMutation.isPending,
    isInWishlist,
  };
}
