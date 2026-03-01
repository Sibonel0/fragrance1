import { Sparkles, Heart, Leaf, Crown } from "lucide-react";

const categories = [
  {
    icon: Sparkles,
    title: "Fresh & Citrus",
    description: "Light and invigorating",
    count: "24 fragrances",
  },
  {
    icon: Heart,
    title: "Floral",
    description: "Romantic and elegant",
    count: "31 fragrances",
  },
  {
    icon: Leaf,
    title: "Woody & Earthy",
    description: "Warm and sophisticated",
    count: "18 fragrances",
  },
  {
    icon: Crown,
    title: "Oriental",
    description: "Exotic and mysterious",
    count: "22 fragrances",
  },
];

export function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl mb-3">Explore by Category</h3>
          <p className="text-gray-600">Find the perfect scent family for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="border border-gray-200 p-8 text-center hover:border-black transition-colors cursor-pointer group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-full mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg mb-2">{category.title}</h4>
                <p className="text-sm text-gray-600 mb-1">
                  {category.description}
                </p>
                <p className="text-xs text-gray-500">{category.count}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
