import { useState, type FormEvent } from 'react';
import {
  ExternalLink,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import type { AuthUser } from '../data/accounts';
import {
  CATEGORY_OPTIONS,
  formatPHP,
  type CategorySlug,
  type Product,
} from '../data/products';
import { ProductImage } from './ProductImage';

interface AdminDashboardViewProps {
  currentUser: AuthUser;
  products: Product[];
  onCreateProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onResetCatalog: () => void;
  onSelectProduct: (productId: string) => void;
  onLogout: () => void;
}

const STUDIO_IMAGE_PRESETS: Array<{ label: string; path: string }> = [
  {
    label: 'Wireless Headphones Studio',
    path: '/src/assets/images/nexora_headphones_1796217945661.jpg',
  },
  {
    label: 'Smart Watch Studio',
    path: '/src/assets/images/nexora_smartwatch_1796217945576.jpg',
  },
  {
    label: 'Casual Sneakers Studio',
    path: '/src/assets/images/nexora_sneakers_1796217944942.jpg',
  },
  {
    label: 'Casual Shirt Studio',
    path: '/src/assets/images/nexora_shirt_1796217945502.jpg',
  },
  {
    label: 'Everyday Backpack Studio',
    path: '/src/assets/images/nexora_backpack_1796217945743.jpg',
  },
  {
    label: 'Classic Hoodie Studio',
    path: '/src/assets/images/nexora_hoodie_1796217946272.jpg',
  },
];

type EditableCategory = Exclude<CategorySlug, 'all'>;

const CATEGORY_LABEL_MAP: Record<EditableCategory, string> = {
  electronics: 'Electronics',
  clothing: 'Clothing',
  footwear: 'Footwear',
  accessories: 'Accessories',
};

interface ListingFormState {
  id: string;
  name: string;
  price: string;
  category: EditableCategory;
  availability: 'In Stock' | 'Low Stock';
  featured: boolean;
  image: string;
  shortDescription: string;
  description: string;
  variantLabel: string;
  variantsText: string;
}

function emptyFormState(): ListingFormState {
  return {
    id: '',
    name: '',
    price: '',
    category: 'electronics',
    availability: 'In Stock',
    featured: false,
    image: STUDIO_IMAGE_PRESETS[0].path,
    shortDescription: '',
    description: '',
    variantLabel: 'Option',
    variantsText: 'Standard',
  };
}

function productToFormState(product: Product): ListingFormState {
  return {
    id: product.id,
    name: product.name,
    price: String(product.price),
    category: product.category,
    availability: product.availability,
    featured: Boolean(product.featured),
    image: product.image,
    shortDescription: product.shortDescription,
    description: product.description,
    variantLabel: product.variantLabel,
    variantsText: product.variants.join(', '),
  };
}

export function AdminDashboardView({
  currentUser,
  products,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetCatalog,
  onSelectProduct,
  onLogout,
}: AdminDashboardViewProps) {
  const [editorMode, setEditorMode] = useState<'create' | 'edit' | null>(null);
  const [formState, setFormState] = useState<ListingFormState>(emptyFormState);
  const [formError, setFormError] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const featuredCount = products.filter((p) => p.featured).length;

  const openCreateModal = () => {
    setFormState(emptyFormState());
    setFormError(null);
    setEditorMode('create');
  };

  const openEditModal = (product: Product) => {
    setFormState(productToFormState(product));
    setFormError(null);
    setEditorMode('edit');
  };

  const closeEditor = () => {
    setEditorMode(null);
    setFormError(null);
  };

  const handleSaveListing = (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(formState.price);
    if (!formState.name.trim()) {
      setFormError('Product name is required.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFormError('Enter a valid price greater than 0.');
      return;
    }
    if (!formState.shortDescription.trim()) {
      setFormError('Short description is required.');
      return;
    }

    const parsedVariants = formState.variantsText
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);

    const slugBase = formState.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const existingProduct =
      editorMode === 'edit'
        ? products.find((p) => p.id === formState.id)
        : undefined;

    const generatedId =
      editorMode === 'edit'
        ? formState.id
        : products.some((p) => p.id === slugBase)
          ? `${slugBase}-${Date.now().toString().slice(-4)}`
          : slugBase || `item-${Date.now()}`;

    const nextProduct: Product = {
      id: generatedId,
      name: formState.name.trim(),
      price: Math.round(parsedPrice * 100) / 100,
      category: formState.category,
      categoryLabel: CATEGORY_LABEL_MAP[formState.category],
      shortDescription: formState.shortDescription.trim(),
      description:
        formState.description.trim() || formState.shortDescription.trim(),
      image: formState.image.trim() || STUDIO_IMAGE_PRESETS[0].path,
      availability: formState.availability,
      featured: formState.featured,
      variantLabel: formState.variantLabel.trim() || 'Option',
      variants: parsedVariants.length > 0 ? parsedVariants : ['Standard'],
      specs: existingProduct?.specs ?? [
        { label: 'Category', value: CATEGORY_LABEL_MAP[formState.category] },
        { label: 'Availability', value: formState.availability },
      ],
    };

    if (editorMode === 'create') {
      onCreateProduct(nextProduct);
      setStatusNotice(`Created listing "${nextProduct.name}".`);
    } else {
      onUpdateProduct(nextProduct);
      setStatusNotice(`Updated listing "${nextProduct.name}".`);
    }

    closeEditor();
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-14">
      {/* Header & Summary */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/[0.08]">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2563EB]">
            Administrator Workspace · {currentUser.name}
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#52525B]">
            Create, edit, or delete store listings. Changes update the live Shop and Home catalog immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <Plus className="w-4 h-4" />
            <span>Create Listing</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResetCatalog();
              setStatusNotice('Catalog restored to default NEXORA listings.');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111111] bg-white border border-black/15 hover:border-black/35 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Catalog</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#111111] bg-white border border-black/15 hover:border-black/35 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">Total Listings</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {products.length}
          </p>
        </div>
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">Featured on Home</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {featuredCount}
          </p>
        </div>
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">In Stock</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {products.filter((p) => p.availability === 'In Stock').length}
          </p>
        </div>
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">Categories</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {new Set(products.map((p) => p.category)).size}
          </p>
        </div>
      </div>

      {statusNotice && (
        <div className="mt-6 px-4 py-3 rounded-lg bg-white border border-black/15 flex items-center justify-between gap-4 text-sm text-[#111111]">
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Dismiss notice"
            className="text-[#71717A] hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Listings Management Table */}
      <div className="mt-8 bg-white border border-black/[0.08] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.08] bg-[#FAFAFA] text-xs font-medium text-[#71717A] uppercase tracking-wider">
                <th className="py-3.5 px-5">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] text-sm">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[#52525B]">
                    No product listings found. Click &ldquo;Create Listing&rdquo; to add one.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAFAFA]/70">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-14 h-11 rounded-md overflow-hidden bg-[#F3F3F1] border border-black/[0.06] shrink-0">
                          <ProductImage
                            src={product.image}
                            alt={product.name}
                            categoryLabel={product.categoryLabel}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#111111] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#71717A] truncate max-w-xs">
                            {product.featured ? 'Featured · ' : ''}
                            {product.variantLabel}: {product.variants.join(', ')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[#52525B] whitespace-nowrap">
                      {product.categoryLabel}
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#111111] tabular-nums whitespace-nowrap">
                      {formatPHP(product.price)}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-medium ${
                          product.availability === 'In Stock'
                            ? 'text-[#15803D]'
                            : 'text-[#B45309]'
                        }`}
                      >
                        {product.availability}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      {pendingDeleteId === product.id ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteProduct(product.id);
                              setPendingDeleteId(null);
                              setStatusNotice(`Deleted listing "${product.name}".`);
                            }}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            className="px-3 py-1.5 text-xs font-medium text-[#52525B] hover:text-[#111111] border border-black/15 rounded-md cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product.id)}
                            aria-label={`View ${product.name}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#52525B] hover:text-[#111111] border border-black/10 rounded-md cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            aria-label={`Edit ${product.name}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] rounded-md cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2] border border-black/10 rounded-md cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Listing Modal */}
      {editorMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label={
            editorMode === 'create' ? 'Create Product Listing' : 'Edit Product Listing'
          }
        >
          <div className="bg-white border border-black/[0.08] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold text-[#111111]">
                {editorMode === 'create' ? 'Create New Listing' : 'Edit Listing'}
              </h2>
              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close editor"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-black/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveListing} className="p-6 space-y-5">
              {formError && (
                <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="listing-name"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Product Name
                  </label>
                  <input
                    id="listing-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="e.g. Studio Desk Lamp"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-price"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Price (₱)
                  </label>
                  <input
                    id="listing-price"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={formState.price}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, price: e.target.value }))
                    }
                    placeholder="1499"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg tabular-nums focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="listing-category"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Category
                  </label>
                  <select
                    id="listing-category"
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        category: e.target.value as EditableCategory,
                      }))
                    }
                    className="w-full h-11 px-3 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  >
                    {CATEGORY_OPTIONS.filter((c) => c.slug !== 'all').map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="listing-availability"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Availability
                  </label>
                  <select
                    id="listing-availability"
                    value={formState.availability}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        availability: e.target.value as 'In Stock' | 'Low Stock',
                      }))
                    }
                    className="w-full h-11 px-3 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                  </select>
                </div>

                <div className="flex items-end pb-2.5">
                  <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#111111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formState.featured}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, featured: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#111111]"
                    />
                    <span>Featured on Home</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="listing-variant-label"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Option Label
                  </label>
                  <input
                    id="listing-variant-label"
                    type="text"
                    value={formState.variantLabel}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, variantLabel: e.target.value }))
                    }
                    placeholder="Size or Finish"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-variants"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Options (comma-separated)
                  </label>
                  <input
                    id="listing-variants"
                    type="text"
                    value={formState.variantsText}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, variantsText: e.target.value }))
                    }
                    placeholder="S, M, L, XL"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="listing-image-preset"
                  className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                >
                  Product Image Preset
                </label>
                <select
                  id="listing-image-preset"
                  value={
                    STUDIO_IMAGE_PRESETS.some((p) => p.path === formState.image)
                      ? formState.image
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value) {
                      setFormState((s) => ({ ...s, image: e.target.value }));
                    }
                  }}
                  className="w-full h-11 px-3 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                >
                  <option value="">Custom path</option>
                  {STUDIO_IMAGE_PRESETS.map((preset) => (
                    <option key={preset.path} value={preset.path}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="listing-short-desc"
                  className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                >
                  Short Summary
                </label>
                <input
                  id="listing-short-desc"
                  type="text"
                  required
                  value={formState.shortDescription}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      shortDescription: e.target.value,
                    }))
                  }
                  placeholder="Concise one-line card summary"
                  className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="listing-full-desc"
                  className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                >
                  Full Description
                </label>
                <textarea
                  id="listing-full-desc"
                  rows={3}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, description: e.target.value }))
                  }
                  placeholder="Detailed product overview shown on the product page"
                  className="w-full p-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#111111] border border-black/15 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg cursor-pointer"
                >
                  {editorMode === 'create' ? 'Save Listing' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
