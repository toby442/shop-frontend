import { Link } from 'react-router';
import './Header.css';

function Header({ count }: { count: number }) {
  return (
    <header className="header">
      <Link to="/" className="logo">我的小店</Link>
      <Link to="/cart" className="cart">购物车 {count}</Link>
    </header>
  );
}

export default Header;