import LoginPage from "./pages/LoginPage";
import AdminProductForm from "./pages/admin/AdminProductForm";
import { useState } from "react";
import { Routes, Route } from "react-router";
import ShopLayout from "./layouts/ShopLayout";
import AdminLayout from "./layouts/AdminLayout";
import HomePage from "./pages/HomePage";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./components/Cart";
import AdminProducts from "./pages/admin/AdminProducts";
import type { Product } from "./types";
import "./App.css";

function App() {
  const [cart, setCart] = useState<Product[]>([]);

  function addToCart(p: Product) {
    setCart([...cart, p]);
  }

  return (
    <Routes>
      <Route element={<ShopLayout cartCount={cart.length} />}>
        <Route path="/" element={<HomePage onAdd={addToCart} />} />
        <Route
          path="/product/:id"
          element={<ProductDetail onAdd={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              items={cart}
              onRemove={(index) => setCart(cart.filter((_, i) => i !== index))}
            />
          }
        />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<AdminProductForm />} />
        <Route path="products/:id/edit" element={<AdminProductForm />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<p>页面不存在</p>} />
    </Routes>
  );
}

export default App;
