import { useState, useEffect } from "react";
import { useAppData } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { authService } from "../main";

type Role = "customer" | "rider" | "seller" | "admin" | null;

const SelectRole = () => {
  const [role, setRole] = useState<Role>(null);
  const [adminExists, setAdminExists] = useState<boolean>(false);
  const { setUser } = useAppData();
  const navigate = useNavigate();

  const roles: Role[] = ["customer", "rider", "seller", "admin"];

  // 🔍 Check if admin already exists when page loads
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const { data } = await axios.get(
          `${authService}/api/auth/admin-exists`
        );
        setAdminExists(data.exists);
      } catch (error) {
        console.log(error);
      }
    };

    checkAdmin();
  }, []);

  const addRole = async () => {
    try {
      // Extra safety check
      if (role === "admin" && adminExists) {
        alert("Admin already exists!");
        return;
      }

      const { data } = await axios.put(
        `${authService}/api/auth/add/role`,
        { role },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      localStorage.setItem("token", data.token);
      setUser(data.user);

      navigate("/", { replace: true });
    } catch (error) {
      alert("Something went wrong");
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-center text-2xl font-bold">
          Choose your role
        </h1>

        <div className="space-y-4">
          {roles.map((r) => {
            const isDisabled = r === "admin" && adminExists;

            return (
              <button
                key={r}
                disabled={isDisabled}
                onClick={() => !isDisabled && setRole(r)}
                className={`w-full rounded-xl border px-4 py-3 text-sm font-medium capitalize transition ${
                  role === r
                    ? "border-[#E23744] bg-[#E23744] text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                } ${
                  isDisabled
                    ? "cursor-not-allowed opacity-50"
                    : ""
                }`}
              >
                {isDisabled
                  ? "Admin (Already Exists)"
                  : `Continue as ${r}`}
              </button>
            );
          })}
        </div>

        <button
          disabled={!role}
          onClick={addRole}
          className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition ${
            role
              ? "border-[#E23744] bg-[#E23744] text-white"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default SelectRole;