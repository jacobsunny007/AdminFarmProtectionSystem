import { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import api from "../services/api";

const SystemConfig = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [newAnimal, setNewAnimal] = useState("");
  const [newThreshold, setNewThreshold] = useState(0.75);

  // Toast
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // Fetch config
  const fetchConfig = async () => {
    try {
      const res = await api.get("/system-config");
      setConfig(res.data);
    } catch (err) {
      console.error("Failed to load system config");
    } finally {
      setLoading(false);
    }
  };

  // Update threshold
  const updateThreshold = async (animal, value) => {
    try {
      await api.put("/system-config/threshold", {
        animal,
        threshold: value,
      });
      fetchConfig();
      showToast(`Threshold updated for ${animal}`);
    } catch (err) {
      console.error("Failed to update threshold");
    }
  };

  // Add animal
  const addAnimal = async () => {
    if (!newAnimal.trim()) return;

    try {
      await api.post("/system-config/threshold", {
        animal: newAnimal,
        threshold: newThreshold,
      });

      setNewAnimal("");
      setNewThreshold(0.75);
      setShowModal(false);
      fetchConfig();
      showToast(`Animal "${newAnimal}" added`);
    } catch (err) {
      console.error("Failed to add animal");
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <p className="text-slate-400">Loading system configuration…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50
          bg-slate-900/90 backdrop-blur
          border border-slate-700
          text-slate-200 text-sm
          px-4 py-2 rounded-lg shadow-lg
          animate-fade-in">
          {toast}
        </div>
      )}

      {/* Page Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            System Configuration
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Control detection models and confidence thresholds
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 text-sm rounded-lg
          bg-emerald-600 text-white
          hover:bg-emerald-500 transition"
        >
          + Add Animal
        </button>
      </div>

      {/* Detection Model */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-medium text-white mb-3">
          Detection Model
        </h2>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Active Model</p>
            <p className="text-xl font-semibold text-emerald-400 mt-1">
              {config.activeModel.name} {config.activeModel.version}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Uploaded on{" "}
              {new Date(
                config.activeModel.uploadedAt
              ).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Detection Confidence Thresholds (UNDER MODEL) */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-6">
        <h2 className="text-lg font-medium text-white mb-5">
          Detection Confidence Thresholds
        </h2>

        <div className="space-y-6">
          {config.thresholds.map((t) => (
            <div key={t.animal}>
              <div className="flex justify-between text-sm text-slate-300 mb-2">
                <span>{t.animal}</span>
                <span className="text-slate-400">
                  {Math.round(t.threshold * 100)}%
                </span>
              </div>

              <input
                type="range"
                min="0.5"
                max="0.99"
                step="0.01"
                value={t.threshold}
                onChange={(e) =>
                  updateThreshold(
                    t.animal,
                    parseFloat(e.target.value)
                  )
                }
                className="w-full accent-emerald-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Add Animal Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-white/10 rounded-xl p-6 w-96 backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-white mb-4">
              Add Animal Threshold
            </h3>

            <input
              type="text"
              placeholder="Animal name"
              value={newAnimal}
              onChange={(e) => setNewAnimal(e.target.value)}
              className="w-full mb-4 px-3 py-2 rounded
              bg-slate-800 text-white outline-none"
            />

            <label className="text-sm text-slate-400">
              Threshold: {Math.round(newThreshold * 100)}%
            </label>

            <input
              type="range"
              min="0.5"
              max="0.99"
              step="0.01"
              value={newThreshold}
              onChange={(e) =>
                setNewThreshold(parseFloat(e.target.value))
              }
              className="w-full accent-emerald-500 mt-1"
            />

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm rounded
                bg-slate-700 text-white"
              >
                Cancel
              </button>

              <button
                onClick={addAnimal}
                className="px-4 py-2 text-sm rounded
                bg-emerald-600 text-white"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default SystemConfig;
