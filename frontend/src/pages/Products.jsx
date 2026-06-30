import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function Products() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [farms, setFarms] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "", quantity: "", unit: "kg", category: "", farmId: "" });
  const [images, setImages] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);

  const loadData = async () => {
    const [productsRes, farmsRes] = await Promise.all([
      axios.get("http://localhost:5000/api/products/mine", { headers: { Authorization: `Bearer ${token}` } }),
      axios.get("http://localhost:5000/api/farms/mine", { headers: { Authorization: `Bearer ${token}` } }),
    ]);
    setProducts(productsRes.data.data || []);
    setFarms(farmsRes.data.data || []);
  };

  useEffect(() => {
    if (token) loadData();
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    images.forEach((image) => payload.append("images", image));

    await axios.post("http://localhost:5000/api/products", payload, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
    });
    setForm({ name: "", description: "", price: "", quantity: "", unit: "kg", category: "", farmId: "" });
    setImages([]);
    loadData();
  };

  const generateDescription = async () => {
    setAiLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/ai/product-description", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm((prev) => ({ ...prev, description: response.data.data?.description || prev.description }));
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <MainLayout>
      <section className="min-h-screen px-5 py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="glass-panel rounded-[1.5rem] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">Crop inventory</p>
                <h1 className="mt-3 text-3xl font-black tracking-tight text-[#102018] sm:text-4xl">Publish buyer-ready products</h1>
                <p className="mt-3 max-w-2xl leading-7 text-[#64756b]">Give every crop a clear category, farm source, price, quantity, and useful description.</p>
              </div>
              <div className="rounded-2xl bg-[#fff4df] px-5 py-4 text-center">
                <p className="text-2xl font-black text-[#92400e]">{products.length}</p>
                <p className="text-sm font-bold text-[#7c4a2d]">active listings</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product name" className="field-input" required />
              <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" className="field-input" />
              <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" className="field-input" required />
              <input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="Quantity" className="field-input" required />
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="Unit" className="field-input" />
              <select value={form.farmId} onChange={(e) => setForm({ ...form, farmId: e.target.value })} className="field-input" required>
                <option value="">Select a farm</option>
                {farms.map((farm) => <option key={farm._id} value={farm._id}>{farm.farmName}</option>)}
              </select>
              <input type="file" accept="image/*" multiple onChange={(e) => setImages(Array.from(e.target.files || []))} className="field-input sm:col-span-2" />
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="field-input min-h-28 sm:col-span-2" />
              <button type="button" onClick={generateDescription} disabled={aiLoading || !form.name} className="rounded-2xl border border-[#244f32]/20 bg-white/80 px-4 py-3 font-bold text-[#244f32] transition hover:bg-[#eaf4e8] disabled:opacity-70">
                {aiLoading ? "Writing..." : "Generate AI description"}
              </button>
              <button className="primary-action px-4 py-3 font-bold">Add product</button>
            </form>
          </div>

          <div className="space-y-4">
            {products.map((product) => (
              <article key={product._id} className="quiet-card rounded-2xl p-6">
                {product.images?.[0] && (
                  <img src={`http://localhost:5000${product.images[0]}`} alt={product.name} className="mb-5 h-44 w-full rounded-2xl object-cover" />
                )}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#92400e]">{product.category || "General"}</p>
                    <h2 className="mt-2 text-2xl font-black text-[#102018]">{product.name}</h2>
                  </div>
                  <span className="rounded-full bg-[#eaf4e8] px-3 py-1 text-sm font-bold text-[#244f32]">{product.quantity} {product.unit}</span>
                </div>
                <p className="mt-4 leading-7 text-[#64756b]">{product.description || "No description added yet."}</p>
                <div className="mt-5 rounded-2xl bg-white/72 p-4">
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#64756b]">Buyer price</p>
                  <p className="mt-1 text-2xl font-black text-[#92400e]">${product.price} / {product.unit}</p>
                </div>
              </article>
            ))}

            {products.length === 0 && (
              <div className="quiet-card rounded-2xl p-6">
                <h2 className="text-xl font-black text-[#102018]">No products listed yet.</h2>
                <p className="mt-2 text-[#64756b]">Create your first listing after adding a farm.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
