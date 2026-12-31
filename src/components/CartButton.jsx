import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/CartContext";
import logo from "../data/Sattori New/Sattori-Logo.png";

const FALLBACK_IMAGE = logo;

export default function CartButton() {
  const { items, count, total, updateQty, removeItem, clearCart } = useCart();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="cart-menu" ref={rootRef}>
      <button
        ref={toggleRef}
        type="button"
        className={`cart-button ${open ? "is-open" : ""}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="cart-popover"
        aria-label={`Shopping cart, ${count} ${count === 1 ? "item" : "items"}`}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.2 8.5h11.6l1 11a1.5 1.5 0 0 1-1.5 1.6H6.7a1.5 1.5 0 0 1-1.5-1.6l1-11Z" />
          <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
        </svg>
        {count > 0 && (
          <span className="cart-count" aria-hidden="true">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>

      {open && (
        <div
          id="cart-popover"
          className="cart-popover"
          role="dialog"
          aria-label="Shopping cart"
        >
          <div className="cart-popover-head">
            <p className="cart-popover-title">Your Cart</p>
            {count > 0 && (
              <button type="button" className="cart-clear" onClick={clearCart}>
                Clear
              </button>
            )}
          </div>

          {count === 0 ? (
            <p className="cart-empty">
              Your cart is empty. Add a little natural care to get started.
            </p>
          ) : (
            <>
              <ul className="cart-items">
                {items.map((item) => (
                  <li key={item.id} className="cart-item">
                    <img
                      className="cart-item-img"
                      src={item.image}
                      alt=""
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">
                        Rs. {item.price}.00{" "}
                        <span className="cart-item-unit">each</span>
                      </p>
                      <div className="cart-item-controls">
                        <div
                          className="cart-qty"
                          role="group"
                          aria-label={`Quantity for ${item.name}`}
                        >
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            −
                          </button>
                          <span aria-live="polite">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-item-remove"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-foot">
                <span>
                  Subtotal
                  <small>
                    {count} {count === 1 ? "item" : "items"}
                  </small>
                </span>
                <strong>Rs. {total}.00</strong>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
