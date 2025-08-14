import type { Product } from "../types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />
      <h2 className="text-lg font-semibold mt-2 line-clamp-2">
        {product.title}
      </h2>
      <p className="text-green-600 font-bold mt-1">${product.price}</p>
    </div>
  );
}
