import { useEffect, useState } from "react";
import { getProducts, getCategories } from "../services/productService";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import type { Product } from "../types/product";
import type { SortOption } from "../types/product";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortOption>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const prodData = await getProducts();
      const catData = await getCategories();
      setProducts(prodData);
      setFiltered(prodData);
      setCategories(catData);
      setLoading(false);
    }
    fetchData();
  }, []);

  useEffect(() => {
    let data = [...products];

    if (search) {
      data = data.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      data = data.filter((p) => p.category === category);
    }

    if (sort === "price-asc") {
      data.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      data.sort((a, b) => b.price - a.price);
    } else if (sort === "name-asc") {
      data.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFiltered(data);
  }, [search, category, sort, products]);

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">🛒 Product Store</h1>
      <Navbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
      />
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
