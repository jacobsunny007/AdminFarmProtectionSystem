import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import api from "../services/api";
import {
  CpuChipIcon,
  UserIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

const Devices = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDevices = async () => {
    try {
      const res = await api.get("/devices");
      setDevices(res.data);
    } catch (error) {
      console.error("Failed to load devices");
    } finally {
      setLoading(false);
    }
  };

  const releaseDevice = async (id) => {
    await api.patch(`/devices/release/${id}`);
    fetchDevices();
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-100">
          Registered Devices
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage and monitor all deployed devices
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-slate-400">Loading devices...</p>
      )}

      {/* Empty State */}
      {!loading && devices.length === 0 && (
        <p className="text-slate-400">
          No devices registered yet.
        </p>
      )}

      {/* Device Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {devices.map((device) => (
          <div
            key={device._id}
            className="rounded-2xl p-6
            bg-white/10 backdrop-blur-xl
            border border-white/15
            shadow-[0_20px_40px_rgba(0,0,0,0.35)]
            transition-all duration-300
            hover:scale-[1.015]"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-slate-100">
                <CpuChipIcon className="h-5 w-5" />
                <span className="font-medium">
                  {device.deviceId}
                </span>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium
                ${
                  device.status === "Assigned"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-amber-500/15 text-amber-400"
                }`}
              >
                {device.status}
              </span>
            </div>

            {/* Details */}
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <UserIcon className="h-4 w-4 text-slate-400" />
                <span>
                  {device.assignedUser || "Not assigned"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDaysIcon className="h-4 w-4 text-slate-400" />
                <span>
                  Registered:{" "}
                  {new Date(device.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Action */}
            {device.status === "Assigned" && (
              <button
                onClick={() => releaseDevice(device._id)}
                className="mt-6 w-full rounded-lg py-2 text-sm font-medium
                border border-rose-400/40 text-rose-300
                hover:bg-rose-500/10 hover:border-rose-400
                transition-all duration-300"
              >
                Release Device
              </button>
            )}
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Devices;
