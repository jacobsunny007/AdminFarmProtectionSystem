import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import api from "../services/api";

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchLogs = async (type = "") => {
    const res = await api.get(`/logs${type ? `?type=${type}` : ""}`);
    setLogs(res.data);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const badgeStyle = {
    INFO: "bg-emerald-100 text-emerald-700",
    WARNING: "bg-amber-100 text-amber-700",
    ERROR: "bg-red-100 text-red-700",
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Logs & Error Reports
          </h1>
          <p className="text-sm text-slate-400">
            System activity and error monitoring
          </p>
        </div>

        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            fetchLogs(e.target.value);
          }}
          className="px-3 py-2 rounded-lg bg-slate-800 text-white"
        >
          <option value="">All Logs</option>
          <option value="INFO">Info</option>
          <option value="WARNING">Warnings</option>
          <option value="ERROR">Errors</option>
        </select>
      </div>

      <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-6">
        <table className="w-full text-sm text-slate-300">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-700">
              <th className="pb-3">Type</th>
              <th className="pb-3">Message</th>
              <th className="pb-3">Timestamp</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr
                key={log._id}
                className="border-b border-slate-800 last:border-none"
              >
                <td className="py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${badgeStyle[log.type]}`}
                  >
                    {log.type}
                  </span>
                </td>

                <td className="py-3">{log.message}</td>

                <td className="py-3 text-slate-400">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default Logs;
