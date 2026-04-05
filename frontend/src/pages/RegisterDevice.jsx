import { useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import api from "../services/api";
import { CpuChipIcon } from "@heroicons/react/24/outline";

const RegisterDevice = () => {
  const [deviceId, setDeviceId] = useState("");
  const [activationCode, setActivationCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await api.post("/devices/register", {
        deviceId,
        activationCode,
      });

      setMessage("Device registered successfully");
      setDeviceId("");
      setActivationCode("");
    } catch (err) {
      setMessage("Failed to register device");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-semibold text-slate-100 mb-6">
          Register Device
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-xl
          border border-white/15 rounded-2xl p-6
          shadow-[0_20px_40px_rgba(0,0,0,0.35)]
          space-y-5"
        >
          {/* Device ID */}
          <div>
            <label className="text-sm text-slate-300">Device ID</label>
            <input
              value={deviceId}
              onChange={(e) => setDeviceId(e.target.value)}
              required
              placeholder="DEV-007"
              className="w-full mt-1 rounded-lg bg-transparent
              border border-slate-400/30 px-4 py-2
              text-slate-100 focus:ring-2 focus:ring-blue-600"
            />
          </div>


          {/* Activation Code */}
          <div>
            <label className="text-sm text-slate-300">
              Activation Code
            </label>
            <input
              value={activationCode}
              onChange={(e) => setActivationCode(e.target.value)}
              required
              placeholder="ACT-83921"
              className="w-full mt-1 rounded-lg bg-transparent
              border border-slate-400/30 px-4 py-2
              text-slate-100 focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Button */}
          <button
            disabled={loading}
            className="w-full flex items-center justify-center gap-2
            bg-gradient-to-r from-blue-600 to-indigo-600
            py-2.5 rounded-lg text-white font-medium
            hover:from-blue-700 hover:to-indigo-700
            transition"
          >
            <CpuChipIcon className="h-5 w-5" />
            {loading ? "Registering..." : "Register Device"}
          </button>

          {message && (
            <p className="text-sm text-center text-slate-300">
              {message}
            </p>
          )}
        </form>
      </div>
    </AdminLayout>
  );
};

export default RegisterDevice;
