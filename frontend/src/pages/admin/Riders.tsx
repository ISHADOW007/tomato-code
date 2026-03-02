import axios from "axios";
import { useEffect, useState } from "react";
import { adminService } from "../../main";
import RiderAdmin from "../../components/RiderAdmin";

type StatusType = "pending" | "approved" | "rejected";

const Riders = () => {
  const [riders, setRiders] = useState<any[]>([]);
  const [status, setStatus] = useState<StatusType>("pending");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchRiders = async () => {
    try {
      setLoading(true);

      console.log("Fetching riders with status:", status);

      const { data } = await axios.get(
        `${adminService}/api/v1/admin/rider?status=${status}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRiders(data.riders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRiders();
  }, [status]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-2xl font-semibold">Riders</h1>

      {/* Status Tabs */}
      <div className="flex gap-3">
        {["pending", "approved", "rejected"].map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s as StatusType)}
            className={`px-4 py-2 rounded-md text-sm capitalize transition ${
              status === s
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <p className="text-gray-500">Loading riders...</p>
        </div>
      ) : riders.length === 0 ? (
        <div className="border rounded-lg p-10 text-center text-gray-500 bg-white">
          No {status} riders
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {riders.map((rider) => (
            <RiderAdmin
              key={rider._id}
              rider={rider}
              onVerify={fetchRiders}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Riders;