import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function Farms() {
  const { token } = useAuth();
  const [farms, setFarms] = useState([]);
  const [advice, setAdvice] = useState(null);
  const [adviceLoading, setAdviceLoading] = useState(false);
  const [form, setForm] = useState({
    farmName: "",
    location: "",
    farmSize: "",
    unit: "Acres",
    soilType: "",
    irrigationType: "",
    budget: "",
    cropSeason: "",
  });

  const loadFarms = async () => {
    const response = await axios.get("http://localhost:5000/api/farms/mine", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setFarms(response.data.data || []);
  };

  useEffect(() => {
    if (token) loadFarms();
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await axios.post("http://localhost:5000/api/farms", form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setForm({ farmName: "", location: "", farmSize: "", unit: "Acres", soilType: "", irrigationType: "", budget: "", cropSeason: "" });
    loadFarms();
  };

  const getCropAdvice = async () => {
    setAdviceLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/ai/crop-advice", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAdvice(response.data.data);
    } finally {
      setAdviceLoading(false);
    }
  };

  return (
    <MainLayout>
      <section className="min-h-screen px-5 py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="glass-panel rounded-[1.5rem] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">Farmer control</p>
                <h1 className="mt-3 text-3xl font-black tracking-tight text-[#102018] sm:text-4xl">Manage your farm portfolio</h1>
                <p className="mt-3 max-w-2xl leading-7 text-[#64756b]">Create structured farm records that feel ready for real operations, not just database entry.</p>
              </div>
              <div className="rounded-2xl bg-[#eaf4e8] px-5 py-4 text-center">
                <p className="text-2xl font-black text-[#244f32]">{farms.length}</p>
                <p className="text-sm font-bold text-[#4f6357]">farms listed</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
              <input value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} placeholder="Farm name" className="field-input" required />
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" className="field-input" required />
              <input type="number" value={form.farmSize} onChange={(e) => setForm({ ...form, farmSize: e.target.value })} placeholder="Farm size" className="field-input" required />
              <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="field-input">
                <option value="Acres">Acres</option>
                <option value="Hectares">Hectares</option>
              </select>
              <input value={form.soilType} onChange={(e) => setForm({ ...form, soilType: e.target.value })} placeholder="Soil type" className="field-input" required />
              <input value={form.irrigationType} onChange={(e) => setForm({ ...form, irrigationType: e.target.value })} placeholder="Irrigation type" className="field-input" required />
              <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="Budget" className="field-input" required />
              <input value={form.cropSeason} onChange={(e) => setForm({ ...form, cropSeason: e.target.value })} placeholder="Crop season" className="field-input" />
              <button className="primary-action px-4 py-3 font-bold">Save farm</button>
              <button type="button" onClick={getCropAdvice} disabled={adviceLoading} className="rounded-2xl border border-[#244f32]/20 bg-white/80 px-4 py-3 font-bold text-[#244f32] transition hover:bg-[#eaf4e8] disabled:opacity-70">
                {adviceLoading ? "Thinking..." : "Get AI crop advice"}
              </button>
            </form>

            {advice && (
              <div className="mt-8 rounded-2xl border border-[#244f32]/10 bg-white/80 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-black text-[#102018]">AI Crop Advisor</h2>
                  {!advice.aiEnabled && <span className="rounded-full bg-[#fff4df] px-3 py-1 text-xs font-bold text-[#92400e]">Fallback</span>}
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {[
                    ["Recommended crops", advice.recommendedCrops],
                    ["Expected risks", advice.risks],
                    ["Fertilizer tips", advice.fertilizerTips],
                    ["Water needs", advice.waterNeeds],
                    ["Budget plan", advice.budgetPlan],
                  ].map(([title, items]) => (
                    <div key={title} className="rounded-2xl bg-[#f8fbf4] p-4">
                      <p className="font-black text-[#244f32]">{title}</p>
                      <ul className="mt-2 space-y-2 text-sm leading-6 text-[#64756b]">
                        {(items || []).map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {farms.map((farm) => (
              <article key={farm._id} className="quiet-card rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2f7d45]">{farm.location}</p>
                    <h2 className="mt-2 text-2xl font-black text-[#102018]">{farm.farmName}</h2>
                  </div>
                  <span className="rounded-full bg-[#eaf4e8] px-3 py-1 text-sm font-bold text-[#244f32]">{farm.unit}</span>
                </div>
                <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  <p className="rounded-xl bg-white/70 p-3"><span className="font-bold text-[#102018]">Size:</span> {farm.farmSize} {farm.unit}</p>
                  <p className="rounded-xl bg-white/70 p-3"><span className="font-bold text-[#102018]">Soil:</span> {farm.soilType}</p>
                  <p className="rounded-xl bg-white/70 p-3"><span className="font-bold text-[#102018]">Irrigation:</span> {farm.irrigationType}</p>
                  <p className="rounded-xl bg-white/70 p-3"><span className="font-bold text-[#102018]">Budget:</span> ${farm.budget}</p>
                </div>
              </article>
            ))}

            {farms.length === 0 && (
              <div className="quiet-card rounded-2xl p-6">
                <h2 className="text-xl font-black text-[#102018]">No farms added yet.</h2>
                <p className="mt-2 text-[#64756b]">Add your first farm to start building the farmer workspace.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
