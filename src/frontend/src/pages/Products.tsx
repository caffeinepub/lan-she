import { useState } from 'react';
import { useProductFilters } from '../hooks/useProductFilters';
import { useGetFilteredProducts } from '../hooks/useQueries';
import ProductCard from '../components/products/ProductCard';
import ProductFilters from '../components/products/ProductFilters';
import ProductSort from '../components/products/ProductSort';
import { Button } from '../components/ui/button';
import { SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';

export default function Products() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterState = useProductFilters();
  const { data: products = [], isLoading } = useGetFilteredProducts(filterState.filter);

  return (
    <div className="container mx-auto px-4 py-12 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 font-serif text-4xl font-light tracking-wide md:text-5xl">
          Our Collection
        </h1>
        <p className="text-muted-foreground">
          Discover timeless pieces crafted with elegance and sophistication
        </p>
      </div>

      {/* Filters & Sort Bar */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile Filter Button */}
          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
                {filterState.activeFilterCount > 0 && (
                  <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                    {filterState.activeFilterCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle className="font-serif tracking-wide">Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <ProductFilters {...filterState} />
              </div>
            </SheetContent>
          </Sheet>

          <div className="text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? 'item' : 'items'}
          </div>
        </div>

        <ProductSort
          sortBy={filterState.sortBy}
          sortDirection={filterState.sortDirection}
          onSortChange={(sortBy, sortDirection) => {
            filterState.setSortBy(sortBy);
            filterState.setSortDirection(sortDirection);
          }}
        />
      </div>

      <div className="flex gap-8">
        {/* Desktop Filters Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24">
            <ProductFilters {...filterState} />
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center">
              <p className="mb-4 text-lg text-muted-foreground">No products found</p>
              {filterState.activeFilterCount > 0 && (
                <Button variant="outline" onClick={filterState.clearFilters}>
                  Clear Filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id.toString()} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
