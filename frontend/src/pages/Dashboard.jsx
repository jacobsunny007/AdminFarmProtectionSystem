import { useEffect, useState, useCallback } from "react";
import AdminLayout from "../layout/AdminLayout";
import api from "../services/api";

import { Line, Pie, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  LineElement,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
);

// ─── Risk colours ────────────────────────────────────────────────────────────
const RISK_COLORS = {
  HIGH: { bg: "rgba(239,68,68,0.85)", border: "#ef4444" },
  MEDIUM: { bg: "rgba(251,191,36,0.85)", border: "#fbbf24" },
  LOW: { bg: "rgba(34,197,94,0.85)", border: "#22c55e" },
};

const ANIMAL_PALETTE = [
  "#6366f1", "#22d3ee", "#f59e0b", "#10b981",
  "#ef4444", "#a78bfa", "#fb923c", "#34d399",
];

// ─── Skeleton loader ──────────────────────────────────────────────────────────
const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-slate-700/50 rounded-xl ${className}`} />
);

// ─── Stat card ────────────────────────────────────────────────────────────────
const StatCard = ({ title, value, subtitle, icon, accentColor, loading }) => (
  <div
    style={{ borderTop: `3px solid ${accentColor}` }}
    className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6
               shadow-lg hover:shadow-xl hover:-translate-y-0.5
               transition-all duration-300 border border-slate-700/50"
  >
    <div className="flex items-start justify-between">
      <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{title}</p>
      <span className="text-2xl">{icon}</span>
    </div>
    {loading ? (
      <Skeleton className="h-10 mt-3 w-24" />
    ) : (
      <h2 className="text-4xl font-bold text-slate-100 mt-3 tabular-nums">{value ?? "—"}</h2>
    )}
    <p className="text-sm mt-2" style={{ color: accentColor }}>{subtitle}</p>
  </div>
);

// ─── Chart wrapper ────────────────────────────────────────────────────────────
const ChartCard = ({ title, badge, children, span = 1, loading }) => (
  <div
    className={`bg-slate-800/70 backdrop-blur-md rounded-2xl p-6
                border border-slate-700/50 shadow-lg
                ${span === 2 ? "xl:col-span-2" : ""}`}
  >
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-slate-100 font-semibold text-base">{title}</h2>
      {badge && (
        <span className="text-xs px-2 py-1 rounded-full bg-slate-700 text-slate-400 font-medium">
          {badge}
        </span>
      )}
    </div>
    {loading ? <Skeleton className="h-56" /> : children}
  </div>
);

// ─── Empty state ──────────────────────────────────────────────────────────────
const EmptyState = ({ message = "No data yet" }) => (
  <div className="flex flex-col items-center justify-center h-48 text-slate-500">
    <span className="text-4xl mb-3">📭</span>
    <p className="text-sm">{message}</p>
  </div>
);

// ─── Shared chart options ─────────────────────────────────────────────────────
const baseChartOpts = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      labels: { color: "#94a3b8", font: { size: 12 } },
    },
    tooltip: {
      backgroundColor: "#1e293b",
      borderColor: "#334155",
      borderWidth: 1,
      titleColor: "#f1f5f9",
      bodyColor: "#cbd5e1",
    },
  },
};

const lineOpts = {
  ...baseChartOpts,
  scales: {
    x: { ticks: { color: "#64748b" }, grid: { color: "rgba(255,255,255,0.05)" } },
    y: {
      ticks: { color: "#64748b", precision: 0 },
      grid: { color: "rgba(255,255,255,0.05)" },
      beginAtZero: true,
    },
  },
};

const barOpts = {
  ...baseChartOpts,
  scales: {
    x: { ticks: { color: "#64748b" }, grid: { color: "rgba(255,255,255,0.05)" } },
    y: {
      ticks: { color: "#64748b", precision: 0 },
      grid: { color: "rgba(255,255,255,0.05)" },
      beginAtZero: true,
    },
  },
};

const pieOpts = {
  ...baseChartOpts,
  plugins: {
    ...baseChartOpts.plugins,
    legend: { position: "bottom", labels: { color: "#94a3b8", font: { size: 12 } } },
  },
};

// ─── Main component ───────────────────────────────────────────────────────────
const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);   // [{_id: "2025-04-01", count: 5}, ...]
  const [animals, setAnimals] = useState([]);   // [{_id: "elephant", count: 3}, ...]
  const [risks, setRisks] = useState([]);   // [{_id: "HIGH", count: 2}, ...]
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastFetched, setLastFetched] = useState(null);

  const fetchAll = useCallback(async () => {
    try {
      const [statsRes, historyRes, animalsRes, risksRes] = await Promise.all([
        api.get("/admin/dashboard-stats"),
        api.get("/analytics/global/history"),
        api.get("/analytics/global/animals"),
        api.get("/analytics/global/risks"),
      ]);

      setStats(statsRes.data);
      setHistory(historyRes.data);
      setAnimals(animalsRes.data);
      setRisks(risksRes.data);
      setLastFetched(new Date());
      setError(null);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError("Failed to load dashboard data. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 30_000); // refresh every 30s
    return () => clearInterval(interval);
  }, [fetchAll]);

  // ── Build chart datasets ──────────────────────────────────────────────────
  const intrusionChart = {
    labels: history.map(h => {
      const d = new Date(h._id);
      return d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
    }),
    datasets: [{
      label: "Detections",
      data: history.map(h => h.count),
      borderColor: "#22d3ee",
      backgroundColor: "rgba(34,211,238,0.12)",
      pointBackgroundColor: "#22d3ee",
      pointRadius: 4,
      tension: 0.4,
      fill: true,
    }],
  };

  const animalChart = {
    labels: animals.map(a => a._id.charAt(0).toUpperCase() + a._id.slice(1)),
    datasets: [{
      label: "Detections",
      data: animals.map(a => a.count),
      backgroundColor: animals.map((_, i) => ANIMAL_PALETTE[i % ANIMAL_PALETTE.length]),
      borderRadius: 6,
      borderSkipped: false,
    }],
  };

  const riskChart = {
    labels: risks.map(r => r._id),
    datasets: [{
      data: risks.map(r => r.count),
      backgroundColor: risks.map(r => RISK_COLORS[r._id]?.bg ?? "rgba(100,116,139,0.7)"),
      borderColor: risks.map(r => RISK_COLORS[r._id]?.border ?? "#64748b"),
      borderWidth: 2,
      hoverOffset: 8,
    }],
  };

  const totalIntrusions = history.reduce((s, h) => s + h.count, 0);

  return (
    <AdminLayout>
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Dashboard Overview</h1>
          <p className="text-slate-500 text-sm mt-1">
            {lastFetched
              ? `Last updated: ${lastFetched.toLocaleTimeString()}`
              : "Loading live data…"}
          </p>
        </div>
        <button
          onClick={fetchAll}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl
                     bg-slate-700 hover:bg-slate-600 text-slate-200
                     transition-all duration-200 font-medium"
        >
          🔄 Refresh
        </button>
      </div>

      {/* ── Error banner ── */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-rose-900/40 border border-rose-700/50 text-rose-300 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total Detections"
          value={totalIntrusions.toLocaleString()}
          subtitle={stats?.highRiskCount ? `⚠ ${stats.highRiskCount} high-risk` : "Live data"}
          icon="🎯"
          accentColor="#ef4444"
          loading={loading}
        />
        <StatCard
          title="Registered Devices"
          value={stats?.totalDevices?.toLocaleString()}
          subtitle={stats?.activeDevices != null ? `${stats.activeDevices} activated` : ""}
          icon="📡"
          accentColor="#22d3ee"
          loading={loading}
        />
        <StatCard
          title="Forest Officers"
          value={stats?.totalOfficers?.toLocaleString()}
          subtitle="Registered officers"
          icon="🌿"
          accentColor="#22c55e"
          loading={loading}
        />
        <StatCard
          title="Last Detected"
          value={stats?.lastDetectedAnimal
            ? stats.lastDetectedAnimal.charAt(0).toUpperCase() + stats.lastDetectedAnimal.slice(1)
            : "—"}
          subtitle={stats?.lastDetectedAt
            ? new Date(stats.lastDetectedAt).toLocaleString("en-IN", {
              day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
            })
            : "No detections yet"}
          icon="🐾"
          accentColor="#a78bfa"
          loading={loading}
        />
      </div>

      {/* ── Charts row 1 ── */}
      <div className="mt-7 grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Line — detection trend (spans 2 cols) */}
        <div className="xl:col-span-2">
          <ChartCard
            title="Detection Trend"
            badge={`${history.length} days`}
            loading={loading}
          >
            {history.length === 0
              ? <EmptyState message="No detection history yet" />
              : <Line data={intrusionChart} options={lineOpts} />
            }
          </ChartCard>
        </div>

        {/* Pie — risk distribution */}
        <ChartCard title="Risk Distribution" loading={loading}>
          {risks.every(r => r.count === 0)
            ? <EmptyState message="No risk data yet" />
            : <Pie data={riskChart} options={pieOpts} />
          }
        </ChartCard>
      </div>

      {/* ── Charts row 2 ── */}
      <div className="mt-5">
        <ChartCard
          title="Animal Frequency"
          badge="Wildlife only"
          span={2}
          loading={loading}
        >
          {animals.length === 0
            ? <EmptyState message="No animal detection data yet" />
            : <Bar data={animalChart} options={barOpts} />
          }
        </ChartCard>
      </div>

      {/* ── Quick summary strip ── */}
      {!loading && stats && (
        <div className="mt-5 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50
                        flex flex-wrap gap-6 text-sm text-slate-400">
          <span>
            🔴 High-risk detections:&nbsp;
            <strong className="text-rose-400">{stats.highRiskCount}</strong>
          </span>
          <span>
            📡 Total devices:&nbsp;
            <strong className="text-cyan-400">{stats.totalDevices}</strong>
            &nbsp;({stats.activeDevices} activated)
          </span>
          <span>
            🌿 Officers:&nbsp;
            <strong className="text-emerald-400">{stats.totalOfficers}</strong>
          </span>
          <span className="ml-auto text-slate-600 text-xs self-center">
            Auto-refreshes every 30s
          </span>
        </div>
      )}
    </AdminLayout>
  );
};

export default Dashboard;