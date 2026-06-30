import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axios from "axios";

export default function Marketplace() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    const response = await axios.get("http://localhost:5000/api/products", {
      params: { search, category },
    });
    setProducts(response.data.data || []);
  };

  useEffect(() => {
    loadProducts();
  }, [search, category]);

  return (
    <MainLayout>
      <section className="min-h-screen px-5 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
            <aside className="glass-panel h-fit rounded-[1.5rem] p-6 sm:p-8">
              <p className="section-kicker text-[#92400e]">Buyer market</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[#102018] sm:text-4xl">Source fresh produce from trusted farms.</h1>
              <p className="mt-4 leading-7 text-[#64756b]">Find produce with a cleaner buying experience: farm origin, category, price, and unit details stay visible before you commit.</p>

              <div className="mt-8 space-y-3">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" className="field-input" />
                <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Filter by category" className="field-input" />
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#fff4df] p-4">
                  <p className="text-2xl font-black text-[#92400e]">{products.length}</p>
                  <p className="text-sm font-semibold text-[#7c4a2d]">available listings</p>
                </div>
                <div className="rounded-2xl bg-[#eaf4e8] p-4">
                  <p className="text-2xl font-black text-[#244f32]">Direct</p>
                  <p className="text-sm font-semibold text-[#4f6357]">farm sourcing</p>
                </div>
              </div>
            </aside>

            <div className="grid gap-5 md:grid-cols-2">
              {products.map((product) => (
                <article key={product._id} className="quiet-card overflow-hidden rounded-2xl bg-white/86">
                  <div className="h-2 bg-gradient-to-r from-[#d97706] via-[#f7d77a] to-[#16a34a]" />
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#92400e]">{product.category || "Fresh"}</p>
                        <h2 className="mt-2 text-2xl font-black text-[#102018]">{product.name}</h2>
                      </div>
                      <span className="rounded-full bg-[#eaf4e8] px-3 py-1 text-sm font-bold text-[#244f32]">Verified</span>
                    </div>
                    <p className="mt-4 min-h-14 leading-7 text-[#64756b]">{product.description || "Fresh farm produce ready for buyer review."}</p>
                    <div className="mt-6 grid gap-3 border-t border-[#244f32]/10 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64756b]">Farm</p>
                        <p className="mt-1 font-bold text-[#102018]">{product.farmId?.farmName || "Unknown farm"}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64756b]">Price</p>
                        <p className="mt-1 text-xl font-black text-[#92400e]">${product.price} / {product.unit}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {products.length === 0 && (
                <div className="glass-panel rounded-[1.5rem] p-8 md:col-span-2">
                  <p className="section-kicker text-[#92400e]">No listings found</p>
                  <h2 className="mt-3 text-2xl font-black text-[#102018]">Try a different search or category.</h2>
                  <p className="mt-3 text-[#64756b]">The marketplace will show polished product cards as soon as farmers publish inventory.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
