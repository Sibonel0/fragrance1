import { ImageWithFallback } from "@/app/components/figma/ImageWithFallBack";
import { Star } from "lucide-react";

const products = [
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
    badge: null,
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
    badge: null,
  },
  {
    id: 6,
    name: "Ocean Mist",
    category: "Aquatic",
    price: 135,
    image:
      "https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2ODc1MDExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    badge: null,
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h3 className="text-3xl mb-3">Featured Fragrances</h3>
            <p className="text-gray-600">
              Handpicked selections from our master perfumers
            </p>
          </div>
          <button className="hidden md:block border border-black px-6 py-2 hover:bg-black hover:text-white transition-colors">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative bg-white mb-4 overflow-hidden aspect-3/4">
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 z-10">
                    {product.badge}
                  </span>
                )}
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Quick View
                </button>
              </div>

              <div>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-black" />
                  <span className="text-sm">{product.rating}</span>
                  <span className="text-sm text-gray-400 ml-1">20 reviews</span>
                </div>
                <h4 className="text-lg mb-1">{product.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                <p className="text-lg">R{product.price}.00</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <button className="border border-black px-8 py-3 hover:bg-black hover:text-white transition-colors w-full sm:w-auto">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
