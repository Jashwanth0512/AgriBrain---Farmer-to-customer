import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, authError, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      navigate("/dashboard");
    } catch (error) {
      // errors are handled in context
    }
  };

  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-5 py-12">
      <div className="glass-panel grid w-full max-w-5xl overflow-hidden rounded-[1.5rem] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-[#102018] p-8 text-white sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f7d77a]">Welcome back</p>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Return to your AgriBrain workspace.</h1>
          <p className="mt-4 leading-7 text-white/72">Manage farm data, product listings, buyer discovery, and order movement from one professional interface.</p>
          <div className="mt-8 grid gap-3">
            <div className="rounded-2xl border border-white/12 bg-white/10 p-4">
              <p className="font-bold">Farmer mode</p>
              <p className="mt-1 text-sm text-white/66">Fields, crops, budgets, and inventory.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/10 p-4">
              <p className="font-bold">Buyer mode</p>
              <p className="mt-1 text-sm text-white/66">Sourcing, pricing, order history, and trust.</p>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <p className="section-kicker">Secure access</p>
          <h2 className="mt-3 text-3xl font-black text-[#102018]">Sign in</h2>
          <p className="mt-2 text-sm leading-6 text-[#64756b]">Access your account and continue from your latest workspace state.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" className="field-input" required />
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="field-input" required />

            {authError && <p className="text-sm font-semibold text-red-600">{authError}</p>}

            <button type="submit" disabled={loading} className="primary-action w-full px-4 py-3 font-bold disabled:opacity-70">
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64756b]">
            New here? <Link to="/register" className="font-bold text-[#244f32]">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
