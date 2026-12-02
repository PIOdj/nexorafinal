import { Search, X } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  type CategorySlug,
  type Product,
} from '../data/products';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  products: Product[];
  selectedCategory: CategorySlug;
  searchQuery: string;
  onCategoryChange: (category: CategorySlug) => void;
  onSearchChange: (query: string) => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function ShopView({
  products,
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectProduct,
  onQuickAdd,
}: ShopViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      normalizedQuery.length === 0 ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const activeCategoryMeta =
    CATEGORY_OPTIONS.find((c) => c.slug === selectedCategory) || CATEGORY_OPTIONS[0];

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-14">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.08]">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
            NEXORA Catalog
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
            Our Products
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#52525B]">
            {activeCategoryMeta.description}
          </p>
        </div>

        {/* Search Input */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative w-full md:w-80 shrink-0"
          role="search"
        >
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            aria-label="Search for products"
            className="w-full h-11 pl-10 pr-10 text-sm bg-white border border-black/15 rounded-lg text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#71717A] hover:text-[#111111] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>

      {/* Category Filter Controls & Result Count */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F1EE] rounded-lg self-start"
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.slug)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  isActive
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#71717A] tabular-nums">
          Showing {filteredProducts.length} of {products.length} products
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 bg-white border border-black/[0.08] rounded-xl p-12 text-center">
          <h2 className="text-lg font-semibold text-[#111111]">
            No matching products found
          </h2>
          <p className="mt-2 text-sm text-[#52525B]">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onSearchChange('');
            }}
            className="mt-6 inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
