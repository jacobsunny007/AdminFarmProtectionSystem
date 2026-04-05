import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import api from "../services/api";

const ForestOfficers = () => {
  const [officers, setOfficers] = useState([]);
  const [officerId, setOfficerId] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const fetchOfficers = async () => {
    const res = await api.get("/officers");
    setOfficers(res.data);
  };

  const registerOfficer = async () => {
    if (!officerId || !password) return;

    await api.post("/officers/register", {
      officerId,
      password,
    });

    setOfficerId("");
    setPassword("");
    fetchOfficers();
    showToast("Forest officer registered");
  };

  useEffect(() => {
    fetchOfficers();
  }, []);

  return (
    <AdminLayout>
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 bg-slate-900 text-slate-200 px-4 py-2 rounded shadow">
          {toast}
        </div>
      )}

      <h1 className="text-2xl font-semibold text-white mb-6">
        Forest Officers
      </h1>

      {/* Register Officer */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-6 mb-8">
        <h2 className="text-lg text-white mb-4">
          Register New Officer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            placeholder="Officer ID"
            value={officerId}
            onChange={(e) => setOfficerId(e.target.value)}
            className="px-4 py-2 rounded bg-slate-800 text-white"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-2 rounded bg-slate-800 text-white"
          />

          <button
            onClick={registerOfficer}
            className="bg-emerald-600 hover:bg-emerald-500 text-white rounded px-4 py-2"
          >
            Register
          </button>
        </div>
      </div>

      {/* Officers List */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-6">
        <h2 className="text-lg text-white mb-4">
          Registered Officers
        </h2>

        <table className="w-full text-sm text-slate-300">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400">
              <th className="pb-2 text-left">Officer ID</th>
              <th className="pb-2 text-left">Status</th>
              <th className="pb-2 text-left">Created</th>
            </tr>
          </thead>

          <tbody>
            {officers.map((o) => (
              <tr key={o._id} className="border-b border-slate-800">
                <td className="py-2">{o.officerId}</td>
                <td className="py-2">{o.status}</td>
                <td className="py-2 text-slate-400">
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default ForestOfficers;
