import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import heroImg from "../assets/hero.jpg";

const farmerMetrics = [
  { value: "18", label: "crop cycles tracked" },
  { value: "42t", label: "ready inventory" },
  { value: "96%", label: "listing completeness" },
];

const features = [
  {
    title: "Farmer Command Center",
    text: "Keep farms, soil details, irrigation, budgets, and seasonal plans in one composed workspace.",
    accent: "bg-[#eaf4e8] text-[#244f32]",
  },
  {
    title: "Buyer Discovery Desk",
    text: "Search fresh inventory with visible farm origin, category, unit price, and availability signals.",
    accent: "bg-[#fff4df] text-[#92400e]",
  },
  {
    title: "Trade-Ready Operations",
    text: "Move from field records to products and orders without making the app feel crowded or improvised.",
    accent: "bg-[#eef2ff] text-[#3730a3]",
  },
];

export default function Home() {
  return (
    <MainLayout>
      <section className="relative overflow-hidden px-5 py-14 sm:py-18 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.92fr]">
          <div>
            <div className="section-kicker">Premium agri commerce</div>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-[#102018] sm:text-5xl lg:text-7xl">
              A sharper way for farmers and buyers to trade fresh produce.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4f6357]">
              AgriBrain turns farm records, crop inventory, and buyer discovery into one polished interface built around trust, clarity, and speed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="primary-action px-6 py-3 font-bold">
                Start workspace
              </Link>
              <Link to="/marketplace" className="rounded-2xl border border-[#d97706]/25 bg-white/80 px-6 py-3 font-bold text-[#92400e] shadow-sm transition hover:bg-[#fff4df]">
                Browse market
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
              {farmerMetrics.map((item) => (
                <div key={item.label} className="quiet-card rounded-2xl p-4">
                  <p className="text-2xl font-black text-[#244f32]">{item.value}</p>
                  <p className="mt-1 text-sm font-medium text-[#64756b]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel overflow-hidden rounded-[1.5rem] p-3">
            <div className="relative min-h-[430px] overflow-hidden rounded-[1.15rem]">
              <img src={heroImg} alt="Farm field" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102018]/90 via-[#102018]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f7d77a]">Live trade view</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur">
                    <p className="text-sm text-white/70">Farmer theme</p>
                    <p className="mt-1 text-xl font-bold">Fields, crops, yield, budget</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur">
                    <p className="text-sm text-white/70">Buyer theme</p>
                    <p className="mt-1 text-xl font-bold">Freshness, source, price, order</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/66 px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="section-kicker">Interface direction</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102018] sm:text-4xl">Professional, grounded, and role-aware.</h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="quiet-card rounded-2xl p-6 transition duration-200 hover:-translate-y-1 hover:bg-white">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] ${feature.accent}`}>
                  AgriBrain
                </span>
                <h3 className="mt-5 text-xl font-black text-[#102018]">{feature.title}</h3>
                <p className="mt-3 leading-7 text-[#64756b]">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
