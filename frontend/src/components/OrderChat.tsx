import { useEffect, useRef, useState } from "react";
import { useSocket } from "../context/SocketContext";
import axios from "axios";
import { realtimeService } from "../main";
import { useAppData } from "../context/AppContext";

interface Props {
  orderId: string;
  onClose: () => void;
}

interface Message {
  _id: string;
  senderId: string;
  text: string;
  createdAt?: string;
}

const OrderChat = ({ orderId, onClose }: Props) => {
  const { socket } = useSocket();
  const { user } = useAppData();

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const userId = user?._id;

  /* =========================
     Fetch Old Messages
  ========================== */
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await axios.get(
          `${realtimeService}/api/v1/chat/messages/${orderId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setMessages(data || []);
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      }
    };

    if (orderId) fetchMessages();
  }, [orderId]);

  /* =========================
     Join Order Room
  ========================== */
  useEffect(() => {
    if (!socket || !orderId) return;

    socket.emit("join_order_chat", { orderId });

    const handleReceiveMessage = (message: Message) => {
      setMessages((prev) => {
        if (prev.find((m) => m._id === message._id)) return prev;
        return [...prev, message];
      });
    };

    socket.on("receive_order_message", handleReceiveMessage);

    return () => {
      socket.off("receive_order_message", handleReceiveMessage);
      socket.emit("leave_order_chat", { orderId });
    };
  }, [socket, orderId]);

  /* =========================
     Auto Scroll
  ========================== */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* =========================
     Send Message
  ========================== */
  const sendMessage = () => {
    if (!text.trim() || !socket || !userId) return;

    const optimisticMessage: Message = {
      _id: `temp-${Date.now()}`,
      senderId: userId,
      text,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimisticMessage]);

    socket.emit("send_order_message", {
      orderId,
      senderId: userId,
      text,
    });

    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  if (!userId) return null;

  return (
    <div className="w-full h-screen flex items-center justify-center 
                    bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-6">
      
      {/* Glass Card */}
      <div className="w-full max-w-md h-[520px] 
                      bg-white/70 backdrop-blur-lg 
                      rounded-3xl shadow-2xl 
                      flex flex-col overflow-hidden border border-white/40">

        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 
                        bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <div>
            <h2 className="font-semibold text-base">Order Chat</h2>
            <p className="text-xs opacity-80">Live with rider</p>
          </div>

          <button
            onClick={onClose}
            className="hover:bg-white/20 p-2 rounded-full transition"
          >
            ✕
          </button>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-white/40">
          {messages.length === 0 && (
            <div className="h-full flex items-center justify-center text-gray-500 text-sm">
              Start conversation 👋
            </div>
          )}

          {messages.map((msg) => {
            const isOwn = msg.senderId === userId;

            return (
              <div
                key={msg._id}
                className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[75%] text-sm shadow
                  ${
                    isOwn
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.createdAt && (
                    <div
                      className={`text-[10px] mt-1 ${
                        isOwn
                          ? "text-white/70 text-right"
                          : "text-gray-400 text-left"
                      }`}
                    >
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT */}
        <div className="border-t bg-white/60 backdrop-blur-md p-3">
          <div className="flex items-center gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type message..."
              className="flex-1 px-4 py-2 border rounded-full 
                         focus:outline-none focus:ring-2 
                         focus:ring-indigo-500 text-sm bg-white"
            />

            <button
              onClick={sendMessage}
              disabled={!text.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 
                         text-white px-4 py-2 rounded-full 
                         text-sm transition disabled:opacity-40"
            >
              Send
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderChat;