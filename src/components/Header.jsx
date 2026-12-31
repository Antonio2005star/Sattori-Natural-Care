import { Link, NavLink } from "react-router-dom";
import CartButton from "./CartButton";
import logo from "../data/Sattori New/Sattori-Logo.png";

const navLinkClass = ({ isActive }) =>
  `whitespace-nowrap text-sm font-medium tracking-wide transition-colors hover:text-green-700 ${
    isActive ? "text-green-700" : "text-stone-700"
  }`;

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#f6f5f4]/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <img
              src={logo}
              alt="Sattori Natural Care"
              className="h-24 w-auto max-w-none object-contain md:h-30"
              decoding="async"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Mobile quick action + cart (cart stays last so its popover aligns right) */}
          <div className="flex items-center gap-2.5 md:gap-3">
            <div className="md:hidden">
              <Link
                to="/shop"
                className="rounded-full border border-green-700 px-3 py-1.5 text-sm font-medium text-green-700 transition-colors hover:bg-green-50"
              >
                Shop
              </Link>
            </div>
            <CartButton />
          </div>
        </div>

        {/* Mobile nav row */}
        <nav
          aria-label="Mobile"
          className="flex justify-center gap-6 pb-3 text-sm md:hidden"
        >
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}