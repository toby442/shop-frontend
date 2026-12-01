import { Link, Outlet } from 'react-router';
import './AdminLayout.css';

function AdminLayout() {
  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <h2>管理后台</h2>
        <nav>
          <Link to="/admin/products">商品管理</Link>
          <Link to="/">← 返回商城</Link>
        </nav>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;