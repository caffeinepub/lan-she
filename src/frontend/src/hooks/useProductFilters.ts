import { useState, useMemo } from 'react';
import type { ProductFilter, SortBy, SortDirection } from '../backend';

export function useProductFilters() {
  const [categories, setCategories] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<SortBy | undefined>(undefined);
  const [sortDirection, setSortDirection] = useState<SortDirection>('descending' as SortDirection);

  const filter: ProductFilter = useMemo(
    () => ({
      categories: categories.length > 0 ? categories : undefined,
      sizes: sizes.length > 0 ? sizes : undefined,
      colors: colors.length > 0 ? colors : undefined,
      priceMin: priceRange[0] > 0 ? priceRange[0] : undefined,
      priceMax: priceRange[1] < 10000 ? priceRange[1] : undefined,
      sortBy,
      sortDirection,
    }),
    [categories, sizes, colors, priceRange, sortBy, sortDirection]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (categories.length > 0) count++;
    if (sizes.length > 0) count++;
    if (colors.length > 0) count++;
    if (priceRange[0] > 0 || priceRange[1] < 10000) count++;
    return count;
  }, [categories, sizes, colors, priceRange]);

  const clearFilters = () => {
    setCategories([]);
    setSizes([]);
    setColors([]);
    setPriceRange([0, 10000]);
  };

  return {
    filter,
    categories,
    setCategories,
    sizes,
    setSizes,
    colors,
    setColors,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    activeFilterCount,
    clearFilters,
  };
}
