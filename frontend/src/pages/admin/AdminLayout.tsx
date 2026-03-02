import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-8">Admin Panel</h2>

        <nav className="flex flex-col gap-3 text-sm">
          <NavLink to="/admin" end className="sidebar-link">
            Dashboard
          </NavLink>

          <NavLink to="/admin/restaurants" className="sidebar-link">
            Restaurants
          </NavLink>

          <NavLink to="/admin/riders" className="sidebar-link">
            Riders
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;