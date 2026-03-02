import { useParams, useNavigate } from "react-router-dom";
import RiderChat from "../components/RiderChat";
import { ArrowLeft } from "lucide-react";

const RiderChatPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  /* =========================
     Invalid Order Screen
  ========================== */
  if (!orderId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-white to-indigo-100 px-4">
        <div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-3xl p-10 text-center max-w-md w-full border border-white/40">
          <h2 className="text-3xl font-bold text-red-500 mb-3">
            Invalid Order
          </h2>
          <p className="text-gray-600 mb-6">
            The order ID is missing or incorrect.
          </p>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  /* =========================
     Main Chat Layout
  ========================== */
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 flex flex-col">

      {/* Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-white/60 border-b border-white/40 px-4 sm:px-8 py-4 flex items-center justify-between shadow-md">

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-white/70 transition"
          >
            <ArrowLeft size={22} />
          </button>

          <div>
            <h1 className="text-lg sm:text-xl font-semibold">
              Customer Chat
            </h1>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Active
            </div>
          </div>
        </div>

        <div className="hidden sm:block">
          <span className="px-4 py-1 text-xs font-medium bg-black text-white rounded-full">
            Order #{orderId.slice(-6)}
          </span>
        </div>
      </div>

      {/* Chat Card */}
      <div className="flex-1 flex justify-center items-center px-4 py-6">
        <div className="w-full max-w-5xl h-[80vh] bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/40 flex flex-col">
          
          <RiderChat
            orderId={orderId}
            onClose={() => navigate(-1)}
          />

        </div>
      </div>
    </div>
  );
};

export default RiderChatPage;