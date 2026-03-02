import axios from "axios";
import { useState } from "react";
import { adminService } from "../main";

const AdminRestaurantCard = ({ restaurant, onVerify }: any) => {
  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState("");
  const token = localStorage.getItem("token");

  const approveRestaurant = async () => {
    try {
      await axios.put(
        `${adminService}/api/v1/admin/restaurant/approve/${restaurant._id}/`,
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

  const rejectRestaurant = async () => {
    try {
      await axios.put(
        `${adminService}/api/v1/admin/restaurant/reject/${restaurant._id}/`,
        { reason },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setShowModal(false);
      setReason("");
      onVerify();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm space-y-3">
        <h3 className="text-lg font-semibold text-gray-800">
          {restaurant.name}
        </h3>

        <p className="text-sm text-gray-500">
          Owner: {restaurant.ownerName}
        </p>

        <p className="text-sm text-gray-500">
          Location: {restaurant.location}
        </p>

        <div className="flex gap-3 pt-3">
          <button
            onClick={approveRestaurant}
            className="px-4 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            Approve
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          >
            Reject
          </button>
        </div>
      </div>

      {/* Reject Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white w-full max-w-md p-6 rounded-lg space-y-4">
            <h2 className="text-lg font-semibold">
              Reject Restaurant
            </h2>

            <textarea
              placeholder="Enter rejection reason..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm bg-gray-200 rounded-md"
              >
                Cancel
              </button>

              <button
                onClick={rejectRestaurant}
                disabled={!reason.trim()}
                className="px-4 py-2 text-sm bg-red-600 text-white rounded-md disabled:opacity-50"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminRestaurantCard;