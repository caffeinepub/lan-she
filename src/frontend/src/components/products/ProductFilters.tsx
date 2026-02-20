import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

interface ProductFiltersProps {
  categories: string[];
  setCategories: (categories: string[]) => void;
  sizes: string[];
  setSizes: (sizes: string[]) => void;
  colors: string[];
  setColors: (colors: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  activeFilterCount: number;
  clearFilters: () => void;
}

const CATEGORIES = ['dresses', 'tops', 'pants'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const COLORS = ['Black', 'White', 'Beige', 'Navy', 'Gray', 'Cream'];

export default function ProductFilters({
  categories,
  setCategories,
  sizes,
  setSizes,
  colors,
  setColors,
  priceRange,
  setPriceRange,
  activeFilterCount,
  clearFilters,
}: ProductFiltersProps) {
  const toggleCategory = (category: string) => {
    setCategories(
      categories.includes(category)
        ? categories.filter((c) => c !== category)
        : [...categories, category]
    );
  };

  const toggleSize = (size: string) => {
    setSizes(sizes.includes(size) ? sizes.filter((s) => s !== size) : [...sizes, size]);
  };

  const toggleColor = (color: string) => {
    setColors(colors.includes(color) ? colors.filter((c) => c !== color) : [...colors, color]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-sm font-medium tracking-wide">FILTERS</h3>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-auto p-0 text-xs">
            Clear All
          </Button>
        )}
      </div>

      <Separator />

      {/* Category */}
      <div className="space-y-3">
        <Label className="font-serif text-xs tracking-wide">CATEGORY</Label>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={categories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <label
                htmlFor={`category-${category}`}
                className="cursor-pointer text-sm capitalize leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Size */}
      <div className="space-y-3">
        <Label className="font-serif text-xs tracking-wide">SIZE</Label>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`rounded-md border px-3 py-1.5 text-xs transition-colors ${
                sizes.includes(size)
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-primary'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Color */}
      <div className="space-y-3">
        <Label className="font-serif text-xs tracking-wide">COLOR</Label>
        <div className="space-y-2">
          {COLORS.map((color) => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox
                id={`color-${color}`}
                checked={colors.includes(color)}
                onCheckedChange={() => toggleColor(color)}
              />
              <label
                htmlFor={`color-${color}`}
                className="cursor-pointer text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {color}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-3">
        <Label className="font-serif text-xs tracking-wide">
          PRICE RANGE: ${priceRange[0]} - ${priceRange[1]}
        </Label>
        <Slider
          min={0}
          max={10000}
          step={100}
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          className="py-4"
        />
      </div>
    </div>
  );
}
