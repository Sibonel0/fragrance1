"use client";

import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  Star,
  Heart,
  Share2,
  Minus,
  Plus,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallBack";

// Mock product data - in a real app this would come from an API
const productsData = {
  "1": {
    id: "1",
    name: "Velvet Oud Intense",
    brand: "ESSENCE",
    price: 245,
    originalPrice: 285,
    rating: 4.8,
    reviewCount: 342,
    description:
      "A sophisticated blend of precious oud wood, velvety roses, and warm amber creates an unforgettable sensory experience. This luxurious fragrance opens with bright bergamot and saffron, evolving into a rich heart of Bulgarian rose and oud, before settling into a warm base of amber, sandalwood, and vanilla.",
    category: "Oriental",
    size: "100ml",
    concentration: "Eau de Parfum",
    notes: {
      top: ["Bergamot", "Saffron", "Pink Pepper"],
      heart: ["Bulgarian Rose", "Oud Wood", "Jasmine"],
      base: ["Amber", "Sandalwood", "Vanilla", "Musk"],
    },
    images: [
      "https://images.unsplash.com/photo-1757313192889-6d25a0e30f6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NjkxNDk4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1759382622584-c1fae60c415d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwaW5ncmVkaWVudHMlMjBuYXR1cmFsfGVufDF8fHx8MTc2OTExNzI4MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1655500061669-1f8ac338a319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGRpc3BsYXl8ZW58MXx8fHwxNzY5MTQ5ODM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767771357444-92072accdcd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwZ2xhc3MlMjBib3R0bGUlMjBtaW5pbWFsfGVufDF8fHx8MTc2OTE0OTgzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    inStock: true,
    features: [
      "Long-lasting formula (8-10 hours)",
      "Hand-crafted in France",
      "Sustainable packaging",
      "Cruelty-free & vegan",
    ],
  },
  "2": {
    id: "2",
    name: "Citrus Garden Fresh",
    brand: "ESSENCE",
    price: 165,
    originalPrice: 195,
    rating: 4.6,
    reviewCount: 287,
    description:
      "A refreshing and invigorating fragrance that captures the essence of a Mediterranean citrus grove in full bloom. Bright notes of bergamot and lemon intertwine with fresh herbs and white florals.",
    category: "Fresh & Citrus",
    size: "75ml",
    concentration: "Eau de Toilette",
    notes: {
      top: ["Bergamot", "Lemon", "Mandarin"],
      heart: ["Neroli", "Basil", "Green Tea"],
      base: ["White Musk", "Cedar", "Vetiver"],
    },
    images: [
      "https://images.unsplash.com/photo-1757313192889-6d25a0e30f6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NjkxNDk4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1759382622584-c1fae60c415d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwaW5ncmVkaWVudHMlMjBuYXR1cmFsfGVufDF8fHx8MTc2OTExNzI4MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1655500061669-1f8ac338a319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGRpc3BsYXl8ZW58MXx8fHwxNzY5MTQ5ODM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767771357444-92072accdcd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwZ2xhc3MlMjBib3R0bGUlMjBtaW5pbWFsfGVufDF8fHx8MTc2OTE0OTgzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    inStock: true,
    features: [
      "Perfect for daily wear",
      "Light and refreshing",
      "Eco-friendly ingredients",
      "Recyclable packaging",
    ],
  },
  "3": {
    id: "3",
    name: "Midnight Rose Noir",
    brand: "ESSENCE",
    price: 285,
    originalPrice: 325,
    rating: 4.9,
    reviewCount: 456,
    description:
      "An enchanting evening fragrance that combines the timeless elegance of dark roses with mysterious spices and precious woods. This scent tells a story of sophistication and allure.",
    category: "Floral",
    size: "100ml",
    concentration: "Parfum",
    notes: {
      top: ["Black Currant", "Bergamot", "Pink Pepper"],
      heart: ["Turkish Rose", "Peony", "Violet"],
      base: ["Patchouli", "Praline", "Musk"],
    },
    images: [
      "https://images.unsplash.com/photo-1757313192889-6d25a0e30f6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NjkxNDk4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1759382622584-c1fae60c415d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwaW5ncmVkaWVudHMlMjBuYXR1cmFsfGVufDF8fHx8MTc2OTExNzI4MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1655500061669-1f8ac338a319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGRpc3BsYXl8ZW58MXx8fHwxNzY5MTQ5ODM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1767771357444-92072accdcd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwZ2xhc3MlMjBib3R0bGUlMjBtaW5pbWFsfGVufDF8fHx8MTc2OTE0OTgzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    inStock: true,
    features: [
      "Highest concentration",
      "Exclusive limited edition",
      "Luxury gift packaging",
      "Certificate of authenticity",
    ],
  },
};

// Recommended products
const recommendedProducts = [
  {
    id: "2",
    name: "Citrus Garden Fresh",
    price: 165,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1767458770505-4daf3e3a3f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlcyUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzY5MTQ5OTE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "3",
    name: "Midnight Rose Noir",
    price: 285,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1758225502621-9102d2856dc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc2OTE0OTkyMHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "1",
    name: "Velvet Oud Intense",
    price: 245,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1768025719875-48ed072f3084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjkxNDk5MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = id ? productsData[id as keyof typeof productsData] : null;

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl mb-4">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-black text-white hover:bg-gray-800"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
        <button onClick={() => navigate("/")} className="hover:text-black">
          Home
        </button>
        <span>/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
            <ImageWithFallback
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === index
                    ? "border-black"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <ImageWithFallback
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Brand & Category */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 uppercase tracking-wider">
              {product.brand}
            </span>
            <span className="text-sm px-3 py-1 bg-gray-100 rounded-full">
              {product.category}
            </span>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-4xl mb-2">{product.name}</h1>
            <p className="text-gray-600">
              {product.concentration} • {product.size}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
                <span className="text-sm px-2 py-1 bg-red-100 text-red-600 rounded">
                  Save ${product.originalPrice - product.price}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          {/* Fragrance Notes */}
          <div className="space-y-3 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-sm uppercase tracking-wider mb-3">
              Fragrance Notes
            </h3>

            <div>
              <p className="text-xs text-gray-600 mb-1">Top Notes</p>
              <p className="text-sm">{product.notes.top.join(", ")}</p>
            </div>

            <div>
              <p className="text-xs text-gray-600 mb-1">Heart Notes</p>
              <p className="text-sm">{product.notes.heart.join(", ")}</p>
            </div>

            <div>
              <p className="text-xs text-gray-600 mb-1">Base Notes</p>
              <p className="text-sm">{product.notes.base.join(", ")}</p>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="p-3 hover:bg-gray-50"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-6 py-3 border-x border-gray-300">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="p-3 hover:bg-gray-50"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors rounded-lg">
              Add to Cart
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-4 border rounded-lg transition-all ${
                isFavorite
                  ? "bg-red-50 border-red-200 text-red-600"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <Heart
                className={`w-6 h-6 ${isFavorite ? "fill-current" : ""}`}
              />
            </button>
            <button className="p-4 border border-gray-300 hover:border-gray-400 rounded-lg transition-colors">
              <Share2 className="w-6 h-6" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 gap-3 pt-6">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="w-5 h-5 text-gray-600" />
              <span>Free shipping on orders over $100</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="w-5 h-5 text-gray-600" />
              <span>100% authentic guarantee</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RotateCcw className="w-5 h-5 text-gray-600" />
              <span>30-day return policy</span>
            </div>
          </div>

          {/* Product Features */}
          <div className="border-t pt-6">
            <h3 className="text-sm uppercase tracking-wider mb-3">
              Product Features
            </h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-sm text-gray-700"
                >
                  <span className="w-1.5 h-1.5 bg-black rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Reviews Section Placeholder */}
      <div className="mt-16 pt-16 border-t">
        <h2 className="text-3xl mb-8">Customer Reviews</h2>

        {/* Reviews Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-8 bg-gray-50 rounded-lg">
            <div className="text-5xl mb-2">{product.rating}</div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">
              Based on {product.reviewCount} reviews
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm w-12">{stars} star</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400"
                    style={{
                      width: `${stars === 5 ? 75 : stars === 4 ? 20 : stars === 3 ? 3 : stars === 2 ? 1 : 1}%`,
                    }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">
                  {stars === 5
                    ? "75%"
                    : stars === 4
                      ? "20%"
                      : stars === 3
                        ? "3%"
                        : stars === 2
                          ? "1%"
                          : "1%"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Reviews */}
        <div className="space-y-6">
          {[
            {
              name: "Sarah M.",
              rating: 5,
              date: "January 15, 2026",
              review:
                "Absolutely stunning fragrance! The oud is perfectly balanced with the rose notes. Lasts all day and receives compliments constantly.",
              verified: true,
            },
            {
              name: "James R.",
              rating: 5,
              date: "January 10, 2026",
              review:
                "This is my signature scent now. Rich, sophisticated, and unique. The bottle is also beautiful on my dresser.",
              verified: true,
            },
            {
              name: "Emma L.",
              rating: 4,
              date: "January 5, 2026",
              review:
                "Love the scent! Very luxurious and long-lasting. Only giving 4 stars because it took a while to ship, but the product itself is perfect.",
              verified: true,
            },
          ].map((review, index) => (
            <div key={index} className="pb-6 border-b">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span>{review.name}</span>
                    {review.verified && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">{review.review}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="px-8 py-3 border border-gray-300 hover:border-black transition-colors">
            Load More Reviews
          </button>
        </div>
      </div>

      {/* You May Also Like */}
      <div className="mt-16 pt-16 border-t">
        <h2 className="text-3xl mb-8">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendedProducts
            .filter((p) => p.id !== id)
            .map((rec) => (
              <div
                key={rec.id}
                onClick={() => {
                  navigate(`/product/${rec.id}`);
                  window.scrollTo(0, 0);
                }}
                className="group cursor-pointer"
              >
                <div className="relative bg-gray-50 mb-4 overflow-hidden aspect-square rounded-lg">
                  <ImageWithFallback
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{rec.rating}</span>
                </div>
                <h4 className="text-lg mb-1">{rec.name}</h4>
                <p className="text-lg">${rec.price}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
