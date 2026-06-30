import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";

const farmerTiles = [
  { to: "/farms", title: "Farm Portfolio", text: "Land records, soil, irrigation, seasons, and budgets.", stat: "Plan" },
  { to: "/products", title: "Crop Inventory", text: "Turn harvest into buyer-ready listings with clear units.", stat: "List" },
  { to: "/orders", title: "Order Flow", text: "Track purchase requests and payment context in one lane.", stat: "Move" },
];

const buyerTiles = [
  { to: "/marketplace", title: "Fresh Marketplace", text: "Browse products by source, price, unit, and category.", stat: "Buy" },
  { to: "/orders", title: "Purchase History", text: "Keep every order, total, and shipping detail visible.", stat: "Track" },
  { to: "/dashboard", title: "Trusted Supply", text: "Use farm-backed listings to make cleaner purchase calls.", stat: "Source" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { token } = useAuth();
  const isBuyer = user?.role === "buyer";
  const tiles = isBuyer ? buyerTiles : farmerTiles;
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const loadInsights = async () => {
      if (!token) return;
      const response = await axios.get("http://localhost:5000/api/ai/dashboard-insights", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInsights(response.data.data?.insights || []);
    };

    loadInsights().catch(() => setInsights([]));
  }, [token]);

  return (
    <MainLayout>
      <section className="min-h-screen px-5 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel overflow-hidden rounded-[1.5rem]">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className={`${isBuyer ? "bg-[#92400e]" : "bg-[#244f32]"} p-8 text-white sm:p-10`}>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">{isBuyer ? "Buyer workspace" : "Farmer workspace"}</p>
                <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Welcome back, {user?.name || "partner"}.</h1>
                <p className="mt-5 max-w-xl leading-7 text-white/78">
                  {isBuyer
                    ? "Your dashboard is tuned for sourcing fresh products, checking order details, and buying with confidence."
                    : "Your dashboard is tuned for farm planning, crop listings, and turning field work into structured sales."}
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="text-2xl font-black">Role</p>
                    <p className="mt-1 text-sm capitalize text-white/70">{user?.role || "user"}</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="text-2xl font-black">3</p>
                    <p className="mt-1 text-sm text-white/70">priority areas</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="text-2xl font-black">Live</p>
                    <p className="mt-1 text-sm text-white/70">account status</p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <p className="section-kicker">{isBuyer ? "Buyer actions" : "Farmer actions"}</p>
                <div className="mt-5 grid gap-4">
                  {tiles.map((tile) => (
                    <Link key={tile.title} to={tile.to} className="quiet-card group grid gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:bg-white sm:grid-cols-[auto_1fr_auto] sm:items-center">
                      <div className={`${isBuyer ? "bg-[#fff4df] text-[#92400e]" : "bg-[#eaf4e8] text-[#244f32]"} flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-black`}>
                        {tile.stat}
                      </div>
                      <div>
                        <h2 className="text-xl font-black text-[#102018]">{tile.title}</h2>
                        <p className="mt-1 leading-6 text-[#64756b]">{tile.text}</p>
                      </div>
                      <span className="font-bold text-[#244f32] transition group-hover:translate-x-1">Open</span>
                    </Link>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="section-kicker">Smart insights</p>
                  <div className="mt-4 grid gap-3">
                    {insights.map((insight) => (
                      <div key={insight.title} className="rounded-2xl border border-[#244f32]/10 bg-white/75 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-black text-[#102018]">{insight.title}</h3>
                          <span className="rounded-full bg-[#fff4df] px-3 py-1 text-xs font-bold text-[#92400e]">{insight.priority}</span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-[#64756b]">{insight.detail}</p>
                      </div>
                    ))}
                    {insights.length === 0 && (
                      <div className="rounded-2xl border border-[#244f32]/10 bg-white/75 p-4 text-sm font-semibold text-[#64756b]">
                        AI insights will appear here after your workspace has activity.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
