import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-semibold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Overview of platform activity
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

        <Link to="/admin/restaurants" className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500">Manage Restaurants</p>
          <h3 className="text-xl font-semibold mt-2">View Applications</h3>
        </Link>

        <Link to="/admin/riders" className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500">Manage Riders</p>
          <h3 className="text-xl font-semibold mt-2">View Applications</h3>
        </Link>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">More Features</p>
          <h3 className="text-xl font-semibold mt-2">
            Coming Soon
          </h3>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;