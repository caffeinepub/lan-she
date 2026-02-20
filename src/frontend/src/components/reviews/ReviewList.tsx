import { useGetReviews } from '../../hooks/useQueries';
import type { ProductId } from '../../backend';
import { Card, CardContent } from '../ui/card';
import { Star } from 'lucide-react';

interface ReviewListProps {
  productId: ProductId;
}

export default function ReviewList({ productId }: ReviewListProps) {
  const { data: reviews = [], isLoading } = useGetReviews(productId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-lg bg-muted" />
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-12 text-center">
        <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  const sortedReviews = [...reviews].sort((a, b) => Number(b.timestamp - a.timestamp));

  return (
    <div className="space-y-4">
      <h3 className="font-serif text-lg font-medium tracking-wide">
        {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
      </h3>
      {sortedReviews.map((review, index) => (
        <Card key={index}>
          <CardContent className="pt-6">
            <div className="mb-3 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                  }`}
                />
              ))}
            </div>
            <p className="mb-3 leading-relaxed text-muted-foreground">{review.reviewText}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(Number(review.timestamp) / 1000000).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
