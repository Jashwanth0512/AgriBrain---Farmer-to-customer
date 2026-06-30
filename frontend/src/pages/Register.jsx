import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register, authError, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "farmer" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      navigate("/dashboard");
    } catch (error) {
      // errors handled in context
    }
  };

  const isBuyer = form.role === "buyer";

  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-5 py-12">
      <div className="glass-panel grid w-full max-w-5xl overflow-hidden rounded-[1.5rem] lg:grid-cols-[0.9fr_1.1fr]">
        <div className={`${isBuyer ? "bg-[#92400e]" : "bg-[#244f32]"} p-8 text-white sm:p-10`}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">Join AgriBrain</p>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
            {isBuyer ? "Build a better produce buying desk." : "Create your digital farm hub."}
          </h1>
          <p className="mt-4 leading-7 text-white/76">
            {isBuyer
              ? "Source products with visible farm context, clean pricing, and a trusted order flow."
              : "Set up your farm profile, publish harvest inventory, and bring buyers closer to your business."}
          </p>
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/12 p-4">
            <p className="font-bold">{isBuyer ? "Buyer theme selected" : "Farmer theme selected"}</p>
            <p className="mt-1 text-sm text-white/70">Your dashboard styling and actions will follow this role.</p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <p className="section-kicker">Account setup</p>
          <h2 className="mt-3 text-3xl font-black text-[#102018]">Create account</h2>
          <p className="mt-2 text-sm leading-6 text-[#64756b]">Choose the role that matches how you will use the platform.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Full name" className="field-input" required />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" className="field-input" required />
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="field-input" required />
            <select name="role" value={form.role} onChange={handleChange} className="field-input">
              <option value="farmer">Farmer</option>
              <option value="buyer">Buyer</option>
            </select>

            {authError && <p className="text-sm font-semibold text-red-600">{authError}</p>}

            <button type="submit" disabled={loading} className={`${isBuyer ? "harvest-action" : "primary-action"} w-full px-4 py-3 font-bold disabled:opacity-70`}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64756b]">
            Already have an account? <Link to="/login" className="font-bold text-[#244f32]">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
