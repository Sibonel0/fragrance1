"use client";

import { useState } from "react";
// import Image from "next/image";

import { useRouter } from "next/navigation";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Velvet Rose",
    category: "Floral",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1739390346134-a9b564de5dfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBwZXJmdW1lfGVufDF8fHx8MTc2ODcxMjYwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Midnight Oud",
    category: "Oriental",
    price: 189,
    image:
      "https://images.unsplash.com/photo-1689287428221-cd3d7b36b763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwYm90dGxlJTIwZ29sZHxlbnwxfHx8fDE3Njg4MDQ0NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    badge: "New",
  },
  {
    id: 3,
    name: "Citrus Breeze",
    category: "Fresh",
    price: 125,
    image:
      "https://images.unsplash.com/photo-1666266677210-2f746a114e84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwYm90dGxlJTIwbWluaW1hbHxlbnwxfHx8fDE3Njg4MDQ0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    badge: "",
  },
  {
    id: 4,
    name: "Imperial Gold",
    category: "Luxury",
    price: 225,
    image:
      "https://images.unsplash.com/photo-1704961212944-524f56df23fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZXxlbnwxfHx8fDE3Njg4MDQ0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5.0,
    badge: "Limited Edition",
  },
  {
    id: 5,
    name: "Sandalwood Noir",
    category: "Woody",
    price: 165,
    image:
      "https://images.unsplash.com/photo-1659450013573-b2d6b39f916a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmFncmFuY2UlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc2ODc4MjQyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    badge: "",
  },
  {
    id: 6,
    name: "Ocean Mist",
    category: "Aquatic",
    price: 135,
    image:
      "https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2ODc1MDExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    badge: "",
  },
];

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  const handleSelect = (id: number) => {
    onClose();
    router.push(`/product/${id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Search products</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Search Input */}
        <input
          type="text"
          autoFocus
          placeholder="Search perfumes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        {/* Results */}
        <div className="mt-4 max-h-80 overflow-y-auto">
          {query && filteredProducts.length === 0 && (
            <p className="text-sm text-gray-500 px-2">No products found.</p>
          )}

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => handleSelect(product.id)}
              className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-gray-50 cursor-pointer transition"
            >
              <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-gray-500">
                  {product.category} • ${product.price}
                </p>
              </div>

              {product.badge && (
                <span className="text-xs px-2 py-1 rounded-full bg-pink-100 text-pink-600 font-medium">
                  {product.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
