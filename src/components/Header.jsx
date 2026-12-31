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
        <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center md:h-20">
          {/* Desktop Nav (left) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 md:flex md:justify-self-start lg:gap-8"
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

          {/* Logo (centered on all screens) */}
          <Link
            to="/"
            className="col-start-2 flex shrink-0 items-center justify-self-center transition-opacity hover:opacity-90"
          >
            <img
              src={logo}
              alt="Sattori Natural Care"
              className="h-24 w-auto max-w-none object-contain md:h-30"
              decoding="async"
            />
          </Link>

          {/* Cart (right — stays last so its popover aligns right) */}
          <div className="col-start-3 flex items-center justify-self-end md:gap-3">
            <CartButton />
          </div>
        </div>

        {/* Mobile nav row */}
        <nav
          aria-label="Mobile"
          className="flex justify-start gap-6 pb-3 text-sm md:hidden"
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