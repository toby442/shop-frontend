import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function ShopLayout({ cartCount }: { cartCount: number }) {
  return (
    <div className="app">
      <Header count={cartCount} />
      <Outlet />
      <Footer />
    </div>
  );
}

export default ShopLayout;
