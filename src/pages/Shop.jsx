import { useState } from "react";
import ProductCard from "../components/ProductCard";
import LeafParticles from "../components/LeafParticles";
import { products, collections } from "../data/products";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...collections.map((c) => c.name)];

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="shop-page page-shell">
      <LeafParticles className="shop-leaf-particles" />

      <div className="shop-head">
        <div>
          <p className="eyebrow">Shop All</p>
          <h1>Shop</h1>
        </div>
        <p className="shop-sub">
          Explore our range of handmade natural soaps — made with traditional
          Kerala wisdom and gentle botanicals.
        </p>
      </div>

      {/* Filter bar */}
      <div className="shop-toolbar">
        <div
          className="shop-filters"
          role="group"
          aria-label="Filter products by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`shop-filter ${
                activeCategory === cat ? "is-active" : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <p className="shop-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </div>

      {/* Full product grid — Quick View is managed globally in App */}
      {filtered.length > 0 ? (
        <div className="shop-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="shop-empty">
          No products in this category yet. More coming soon.
        </p>
      )}
    </div>
  );
}
