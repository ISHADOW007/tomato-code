import axios from "axios";
import { useEffect, useState } from "react";
import { adminService } from "../../main";
import AdminRestaurantCard from "../../components/AdminRestaurantCard";

type StatusType = "pending" | "approved" | "rejected";

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [status, setStatus] = useState<StatusType>("pending");

  const token = localStorage.getItem("token");

  const fetchRestaurants = async () => {
    const { data } = await axios.get(
      `${adminService}/api/v1/admin/restaurant?status=${status}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setRestaurants(data.restaurants);
  };

  useEffect(() => {
    fetchRestaurants();
  }, [status]);

  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-semibold">Restaurants</h1>

      {/* Status Tabs */}
      <div className="flex gap-3">
        {["pending", "approved", "rejected"].map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s as StatusType)}
            className={`px-4 py-2 text-sm rounded-md capitalize ${
              status === s
                ? "bg-gray-900 text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {restaurants.length === 0 ? (
          <div className="bg-white p-8 rounded-lg border border-gray-200 text-center text-gray-500 capitalize">
            No {status} restaurants
          </div>
        ) : (
          restaurants.map((r) => (
            <AdminRestaurantCard
              key={r._id}
              restaurant={r}
              onVerify={fetchRestaurants}
            />
          ))
        )}
      </div>

    </div>
  );
};

export default Restaurants;