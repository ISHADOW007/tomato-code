import axios from "axios";
import { useEffect, useState } from "react";
import { adminService } from "../main";
import AdminRestaurantCard from "../components/AdminRestaurantCard";
import RiderAdmin from "../components/RiderAdmin";

type StatusType = "pending" | "approved" | "rejected";

const Admin = () => {
  const [restaurant, setRestaurant] = useState<any[]>([]);
  const [riders, setRiders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [tab, setTab] = useState<"restaurant" | "rider">("restaurant");
  const [status, setStatus] = useState<StatusType>("pending");

  const token = localStorage.getItem("token");

  const fetchRestaurants = async () => {
    const { data } = await axios.get(
      `${adminService}/api/v1/admin/restaurant?status=${status}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setRestaurant(data.restaurants);
  };

  const fetchRiders = async () => {
    const { data } = await axios.get(
      `${adminService}/api/v1/admin/rider?status=${status}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setRiders(data.riders);
  };

  useEffect(() => {
    setLoading(true);
    if (tab === "restaurant") {
      fetchRestaurants();
    } else {
      fetchRiders();
    }
    setLoading(false);
  }, [tab, status]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-sm">Loading admin panel...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 py-8 space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage platform applications
          </p>
        </div>

        {/* Main Tabs */}
        <div className="flex gap-2 bg-white p-2 rounded-lg border border-gray-200 w-fit">
          <button
            onClick={() => {
              setTab("restaurant");
              setStatus("pending");
            }}
            className={`px-4 py-2 rounded-md text-sm ${
              tab === "restaurant"
                ? "bg-gray-900 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Restaurants
          </button>

          <button
            onClick={() => {
              setTab("rider");
              setStatus("pending");
            }}
            className={`px-4 py-2 rounded-md text-sm ${
              tab === "rider"
                ? "bg-gray-900 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Riders
          </button>
        </div>

        {/* Status Tabs */}
        <div className="flex gap-3">
          {["pending", "approved", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s as StatusType)}
              className={`px-4 py-2 text-sm rounded-md capitalize ${
                status === s
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tab === "restaurant" &&
            (restaurant.length === 0 ? (
              <div className="bg-white p-8 rounded-lg border border-gray-200 text-center text-gray-500 capitalize">
                No {status} restaurants
              </div>
            ) : (
              restaurant.map((r) => (
                <AdminRestaurantCard
                  key={r._id}
                  restaurant={r}
                  onVerify={() => {
                    if (tab === "restaurant") fetchRestaurants();
                  }}
                />
              ))
            ))}

          {tab === "rider" &&
            (riders.length === 0 ? (
              <div className="bg-white p-8 rounded-lg border border-gray-200 text-center text-gray-500 capitalize">
                No {status} riders
              </div>
            ) : (
              riders.map((r) => (
                <RiderAdmin
                  key={r._id}
                  rider={r}
                  onVerify={() => {
                    if (tab === "rider") fetchRiders();
                  }}
                />
              ))
            ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;