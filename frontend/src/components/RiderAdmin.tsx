import axios from "axios";
import { adminService } from "../main";

interface RiderAdminProps {
  rider: any;
  onVerify: () => void;
}

const RiderAdmin = ({ rider, onVerify }: RiderAdminProps) => {
  const token = localStorage.getItem("token");

  const approveRider = async () => {
    try {
      await axios.put(
        `${adminService}/api/v1/admin/rider/approve/${rider._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onVerify();
    } catch (error) {
      console.log(error);
    }
  };

  const rejectRider = async () => {
    try {
      await axios.put(
        `${adminService}/api/v1/admin/rider/reject/${rider._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onVerify();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white shadow-sm border rounded-xl p-5 space-y-3 hover:shadow-md transition">
      <div>
        <h3 className="text-lg font-semibold">{rider.name}</h3>
        <p className="text-sm text-gray-500">{rider.email}</p>
        <p className="text-sm text-gray-500">{rider.phone}</p>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={approveRider}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
        >
          Approve
        </button>

        <button
          onClick={rejectRider}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default RiderAdmin;