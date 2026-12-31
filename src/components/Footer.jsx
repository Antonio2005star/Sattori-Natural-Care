import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#f6f5f4] border-t border-stone-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-[Archivo] text-lg font-bold text-stone-900 mb-3">
              Sattori Natural Care
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Rooted in Kerala. Made for Modern India. Traditional natural care
              for everyday life.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-stone-900 mb-3 tracking-wide uppercase">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/shop" className="text-stone-600 hover:text-green-700 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-stone-600 hover:text-green-700 transition-colors">
                  Bath & Body
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-stone-600 hover:text-green-700 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-stone-600 hover:text-green-700 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter teaser */}
          <div>
            <h4 className="text-sm font-semibold text-stone-900 mb-3 tracking-wide uppercase">
              Stay Connected
            </h4>
            <p className="text-sm text-stone-600 mb-4">
              Be the first to know about new collections and exclusive offers.
            </p>
            <Link
              to="/contact"
              className="inline-block text-sm font-medium text-white bg-green-700 hover:bg-green-800 px-5 py-2.5 rounded-full transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-stone-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Sattori Natural Care. All rights reserved.</p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/sattori.naturalcare"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-700 transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
