import { ImageWithFallback } from "@/app/components/figma/ImageWithFallBack";

export function Hero() {
  return (
    <section className="relative h-150 bg-gray-50 overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2ODc1MDExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury Perfume"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/40 to-transparent"></div>
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-xl text-white">
          <p className="text-sm tracking-widest mb-4">WINTER COLLECTION 2026</p>
          <h2 className="text-5xl md:text-6xl mb-6">
            Discover Your Signature Scent
          </h2>
          <p className="text-lg mb-8 text-gray-200">
            Experience the art of fine fragrance with our curated collection of
            luxury perfumes.
          </p>
          <button className="bg-white text-black px-8 py-3 hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
}
