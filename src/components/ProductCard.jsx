import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/CartContext";
import { useQuickView } from "../context/QuickViewContext";
import logo from "../data/Sattori New/Sattori-Logo.png";

const FALLBACK_IMAGE = logo;

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const openQuickView = useQuickView();
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(addedTimer.current), []);

  const handleQuickView = () => openQuickView(product);

  const handleAddToCart = (event) => {
    // Never let the click bubble up and open Quick View.
    event.stopPropagation();
    addItem(product);
    setJustAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article className="group product-card bg-white rounded-2xl overflow-hidden border border-stone-200">
      <div className="product-card-media">
        <button
          type="button"
          className="product-card-open"
          onClick={handleQuickView}
          aria-haspopup="dialog"
          aria-label={`Quick view: ${product.name}`}
        >
          <img
            src={product.image}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <span className="quick-view-badge" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
              <circle cx="12" cy="12" r="2.6" />
            </svg>
            Quick View
          </span>
        </button>
      </div>

      <div className="product-card-body">
        <p className="product-card-cat">{product.category}</p>
        <h3 className="product-card-title">
          <button
            type="button"
            onClick={handleQuickView}
            aria-haspopup="dialog"
          >
            {product.name}
          </button>
        </h3>
        <p className="product-card-price">Rs. {product.price}.00</p>
        <button
          type="button"
          className={`btn btn-primary product-card-add ${
            justAdded ? "is-added" : ""
          }`}
          onClick={handleAddToCart}
        >
          {justAdded ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
