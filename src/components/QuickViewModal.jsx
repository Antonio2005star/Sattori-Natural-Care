import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";
import logo from "../data/Sattori New/Sattori-Logo.png";

const FALLBACK_IMAGE = logo;
const CLOSE_DELAY = 280;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function QuickViewModal({ product, onClose }) {
  const { addItem } = useCart();
  const [shownProduct, setShownProduct] = useState(null);
  const [open, setOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimer = useRef(null);
  const addedTimer = useRef(null);
  const rafRef = useRef(null);

  // Mount / unmount transition: keep the last product rendered while fading out.
  useEffect(() => {
    window.clearTimeout(closeTimer.current);
    cancelAnimationFrame(rafRef.current);

    if (product) {
      if (!triggerRef.current) triggerRef.current = document.activeElement;
      setShownProduct(product);
      setJustAdded(false);
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => setOpen(true));
      });
      return () => cancelAnimationFrame(rafRef.current);
    }

    setOpen(false);
    closeTimer.current = window.setTimeout(
      () => {
        setShownProduct(null);
        const trigger = triggerRef.current;
        triggerRef.current = null;
        if (trigger && document.contains(trigger)) {
          trigger.focus({ preventScroll: true });
        }
      },
      prefersReducedMotion() ? 0 : CLOSE_DELAY
    );
    return () => window.clearTimeout(closeTimer.current);
  }, [product]);

  // Clear pending "Added" feedback timer on unmount.
  useEffect(
    () => () => {
      window.clearTimeout(addedTimer.current);
      cancelAnimationFrame(rafRef.current);
    },
    []
  );

  // Scroll lock, focus handling, Escape key and focus trap while open.
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panelRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panelRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [open, onClose]);

  const handleBackdropMouseDown = useCallback(
    (event) => {
      if (event.target === event.currentTarget) onClose();
    },
    [onClose]
  );

  if (!shownProduct) return null;

  const ingredients = shownProduct.ingredients ?? [];
  const isHairCare = shownProduct.category === "Hair Care";
  const suitabilityLabel = isHairCare ? "Hair Type" : "Skin Type";

  const handleAddToCart = () => {
    addItem(shownProduct);
    setJustAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setJustAdded(false), 1600);
  };

  return createPortal(
    <div
      className={`quick-view-overlay ${open ? "is-open" : ""}`}
      onMouseDown={handleBackdropMouseDown}
      aria-hidden={open ? undefined : "true"}
    >
      <div
        ref={panelRef}
        className="quick-view-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        tabIndex={-1}
      >
        <button
          ref={closeRef}
          type="button"
          className="quick-view-close"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="quick-view-scroll">
          <div className="quick-view-grid">
            <div className="quick-view-media">
              <img
                src={shownProduct.image}
                alt={shownProduct.name}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              <span className="quick-view-chip">
                {shownProduct.category}
              </span>
            </div>

            <div className="quick-view-content">
              <div className="quick-view-head">
                <p className="eyebrow">Quick View</p>
                <h2 id="quick-view-title">{shownProduct.name}</h2>
                <p className="quick-view-price">Rs. {shownProduct.price}.00</p>
              </div>

              <p className="quick-view-desc">{shownProduct.description}</p>

              <div className="quick-view-details">
                <div className="quick-view-detail">
                  <h3 className="quick-view-label">Key Ingredients</h3>
                  {ingredients.length > 0 ? (
                    <ul className="quick-view-ingredients">
                      {ingredients.map((ingredient) => (
                        <li key={ingredient}>
                          <span className="quick-view-leaf" aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 20c0-6 3.5-10 8-11 0 6-3 11-8 11Z" />
                              <path d="M12 20c0-4-2.5-7-6-8 0 4 2.5 8 6 8Z" />
                            </svg>
                          </span>
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="quick-view-skin">
                      Traditional botanical blend
                    </p>
                  )}
                </div>

                <div className="quick-view-detail">
                  <h3 className="quick-view-label">{suitabilityLabel}</h3>
                  <p className="quick-view-skin">{shownProduct.skinType}</p>
                </div>
              </div>

              <div className="quick-view-actions">
                <button
                  type="button"
                  className={`btn btn-primary quick-view-add ${
                    justAdded ? "is-added" : ""
                  }`}
                  onClick={handleAddToCart}
                >
                  {justAdded ? "Added to Cart ✓" : "Add to Cart"}
                </button>
                <p className="quick-view-note">
                  Handcrafted in small batches · Inspired by Kerala’s
                  traditional care
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
