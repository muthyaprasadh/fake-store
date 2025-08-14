import type { SortOption } from "../types/product";

interface NavbarProps {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  sort: SortOption;
  setSort: (value: SortOption) => void;
  categories: string[];
}

export default function Navbar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  categories,
}: NavbarProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        className="border p-2 rounded w-full sm:w-64"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter */}
      <select
        className="border p-2 rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map((cat, idx) => (
          <option key={idx} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        className="border p-2 rounded"
        value={sort}
        onChange={(e) => setSort(e.target.value as SortOption)}
      >
        <option value="">Sort By</option>
        <option value="price-asc">Price Low → High</option>
        <option value="price-desc">Price High → Low</option>
        <option value="name-asc">Name A → Z</option>
      </select>
    </div>
  );
}
