import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h4 className="text-xl tracking-wider mb-4">ESSENCE</h4>
            <p className="text-sm text-gray-600">
              Crafting memories through the art of fine fragrance since 1995.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h5 className="mb-4">Shop</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Women&apos;s Fragrances
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Men&apos;s Fragrances
                </a>
              </li>
              {/* <li>
                <a href="#" className="hover:text-black transition-colors">
                  Gift Sets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Travel Size
                </a>
              </li> */}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h5 className="mb-4">Customer Care</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Contact Us
                </a>
              </li>
              {/* <li>
                <a href="#" className="hover:text-black transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Track Order
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  Size Guide
                </a>
              </li> */}
              <li>
                <a href="#" className="hover:text-black transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h5 className="mb-4">Connect</h5>
            <div className="flex gap-4 mb-4">
              <a
                href="#"
                className="p-2 border border-gray-300 hover:border-black transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 border border-gray-300 hover:border-black transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 border border-gray-300 hover:border-black transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-600">
              Follow us for inspiration and exclusive offers
            </p>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-gray-600">
          <p>
            &copy; 2026 ESSENCE. All rights reserved. | Privacy Policy | Terms
            of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
