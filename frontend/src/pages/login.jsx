import { useState } from "react";
import api from "../services/api";
import {
  LockClosedIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    show: false,
    message: "",
    type: "", // success | error
  });

  const showSnackbar = (message, type) => {
    setSnackbar({ show: true, message, type });
    setTimeout(() => {
      setSnackbar({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/admin/login", { email, password });
      localStorage.setItem("adminToken", res.data.token);

      showSnackbar("Login successful. Redirecting…", "success");

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1200);
    } catch {
      showSnackbar("Invalid credentials. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Snackbar */}
      {snackbar.show && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3
          px-5 py-3 rounded-xl shadow-lg text-sm font-medium
          transition-all duration-500 ease-out animate-snackbar
          ${
            snackbar.type === "success"
              ? "bg-slate-100 text-slate-800 border border-slate-300"
              : "bg-rose-600 text-white"
          }`}
        >
          {snackbar.type === "success" ? (
            <CheckCircleIcon className="h-5 w-5 text-emerald-600" />
          ) : (
            <XCircleIcon className="h-5 w-5 text-white" />
          )}
          {snackbar.message}
        </div>
      )}

      {/* Page Background */}
      <div
        className="min-h-screen flex items-center justify-center
        bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900
        px-4 font-[system-ui]"
      >
        {/* Login Card */}
        <div
          className="w-full max-w-md rounded-2xl
          bg-white/90 backdrop-blur-xl
          shadow-[0_25px_60px_rgba(0,0,0,0.4)]
          p-8 animate-fade-in"
        >
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div
              className="bg-gradient-to-br from-blue-600 to-indigo-600
              p-4 rounded-2xl mb-4 shadow-lg"
            >
              <ShieldCheckIcon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-800">
              Admin Console
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Secure system access
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Email Address
              </label>
              <div className="relative">
                <EnvelopeIcon className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="admin@system.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300
                  pl-10 pr-4 py-2.5 text-sm transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-blue-600
                  focus:border-blue-600"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Password
              </label>
              <div className="relative">
                <LockClosedIcon className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300
                  pl-10 pr-4 py-2.5 text-sm transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-blue-600
                  focus:border-blue-600"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg py-2.5 font-medium
              bg-gradient-to-r from-blue-600 to-indigo-600
              text-white shadow-md
              hover:from-blue-700 hover:to-indigo-700
              transition-all duration-300
              active:scale-[0.98]
              disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in…" : "Login"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-xs text-slate-400 text-center mt-6">
            Farm Protection System · Admin Access Only
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.6s ease-out;
          }

          @keyframes snackbar {
            from { opacity: 0; transform: translateX(40px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .animate-snackbar {
            animation: snackbar 0.4s ease-out;
          }
        `}
      </style>
    </>
  );
};

export default Login;
