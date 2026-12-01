import { Link, Outlet, Navigate, useNavigate } from "react-router";
import { getToken, getUser, logout } from "../services/auth";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  if (!getToken()) {
    return <Navigate to="/login" replace />;
  }

  const user = getUser();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <h2>管理后台</h2>
        <nav>
          <Link to="/admin/products">商品管理</Link>
          <Link to="/">← 返回商城</Link>
        </nav>

        <div className="admin-user">
          <span>{user?.name}</span>
          <button onClick={handleLogout}>退出登录</button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
