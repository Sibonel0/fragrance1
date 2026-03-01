import { ImageWithFallback } from "./figma/ImageWithFallBack";
import { Sparkles, Award, Heart, Users } from "lucide-react";

export default function App() {
  const values = [
    {
      icon: Sparkles,
      title: "Artisan Craftsmanship",
      description:
        "Each fragrance is meticulously crafted by master perfumers with decades of experience.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "We source only the finest ingredients from around the world to create unforgettable scents.",
    },
    {
      icon: Heart,
      title: "Passion for Perfume",
      description:
        "Our love for fragrance drives us to create unique, memorable olfactory experiences.",
    },
    {
      icon: Users,
      title: "Community First",
      description:
        "Building a community of fragrance enthusiasts who appreciate the art of perfumery.",
    },
  ];

  const timeline = [
    {
      year: "2015",
      event: "Founded with a vision to revolutionize luxury fragrances",
    },
    { year: "2017", event: "Opened our first flagship store in Paris" },
    {
      year: "2019",
      event: "Launched our signature collection of 12 exclusive scents",
    },
    { year: "2022", event: "Expanded to 50+ countries worldwide" },
    { year: "2025", event: "Introduced personalized fragrance consultations" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-rose-50 via-white to-orange-50" />
        <div className="absolute inset-0 bg-linear-to-t from-white/80 to-transparent" />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-6xl md:text-7xl mb-6 leading-tight">
            Crafting{" "}
            <span className="bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Timeless Elegance
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We believe fragrance is more than just a scent—it&apos;s an
            expression of identity, a memory, and a work of art.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              What began as a small atelier in the heart of Paris has blossomed
              into a global destination for fragrance connoisseurs. Our founder,
              inspired by the aromatic markets of Grasse and the vibrant streets
              of Istanbul, set out to create perfumes that transcend time and
              trends.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every bottle tells a story. Every note evokes an emotion. We
              combine centuries-old perfumery traditions with modern innovation
              to deliver fragrances that are both nostalgic and
              forward-thinking.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we continue to push boundaries, exploring rare ingredients
              and unconventional combinations to create scents that leave a
              lasting impression.
            </p>
          </div>

          <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80"
              alt="Perfume laboratory"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-linear-to-br from-rose-50 via-white to-orange-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">What We Stand For</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our core values guide everything we do, from sourcing ingredients
              to crafting the perfect blend.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-pink-500 to-orange-500 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Our Journey</h2>
            <p className="text-gray-600">
              Milestones that shaped who we are today
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-20 h-20 rounded-full bg-linear-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white">
                    {item.year}
                  </div>
                </div>
                <div className="flex-1 pt-4">
                  <p className="text-lg text-gray-700">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Meet Our Master Perfumers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The artists behind every exquisite fragrance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
                  alt="Master perfumer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl mb-1">Sophie Laurent</h3>
              <p className="text-sm text-pink-500 mb-2">Master Perfumer</p>
              <p className="text-gray-600 text-sm">
                30 years of expertise in floral and oriental compositions
              </p>
            </div>

            <div className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                  alt="Master perfumer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl mb-1">Marcus Chen</h3>
              <p className="text-sm text-pink-500 mb-2">Creative Director</p>
              <p className="text-gray-600 text-sm">
                Specializes in woody and spicy fragrance architectures
              </p>
            </div>

            <div className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80"
                  alt="Master perfumer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl mb-1">Elena Rossi</h3>
              <p className="text-sm text-pink-500 mb-2">Senior Perfumer</p>
              <p className="text-gray-600 text-sm">
                Expert in fresh citrus and aquatic fragrance families
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-linear-to-br from-pink-500 to-orange-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6">
            Begin Your Fragrance Journey
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Discover your signature scent with our personalized consultation
            service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-pink-500 rounded-xl hover:bg-gray-50 transition">
              Book a Consultation
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl hover:bg-white/10 transition">
              Explore Our Collection
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
