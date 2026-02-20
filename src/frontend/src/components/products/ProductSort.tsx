import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import type { SortBy, SortDirection } from '../../backend';

interface ProductSortProps {
  sortBy: SortBy | undefined;
  sortDirection: SortDirection;
  onSortChange: (sortBy: SortBy | undefined, sortDirection: SortDirection) => void;
}

export default function ProductSort({ sortBy, sortDirection, onSortChange }: ProductSortProps) {
  const currentValue = sortBy
    ? `${sortBy}-${sortDirection}`
    : 'default';

  const handleChange = (value: string) => {
    if (value === 'default') {
      onSortChange(undefined, 'descending' as SortDirection);
    } else {
      const [sort, direction] = value.split('-');
      onSortChange(sort as SortBy, direction as SortDirection);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">Sort by:</span>
      <Select value={currentValue} onValueChange={handleChange}>
        <SelectTrigger className="w-[200px] font-serif text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Featured</SelectItem>
          <SelectItem value="price-ascending">Price: Low to High</SelectItem>
          <SelectItem value="price-descending">Price: High to Low</SelectItem>
          <SelectItem value="dateAdded-descending">Newest Arrivals</SelectItem>
          <SelectItem value="name-ascending">Name: A to Z</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
