import { useCallback, useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Layout from "./components/Layout";
import QuickViewModal from "./components/QuickViewModal";
import { CartProvider } from "./context/CartContext";
import { QuickViewProvider } from "./context/QuickViewContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";

function AppRoutes() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const location = useLocation();

  const openQuickView = useCallback((product) => {
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  // Close any open Quick View when the route changes.
  useEffect(() => {
    setQuickViewProduct(null);
  }, [location.pathname]);

  return (
    <QuickViewProvider onOpen={openQuickView}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>

      {/* One shared Quick View modal for every page */}
      <QuickViewModal product={quickViewProduct} onClose={closeQuickView} />
    </QuickViewProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  );
}
