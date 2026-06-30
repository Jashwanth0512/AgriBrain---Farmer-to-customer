import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function Orders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const response = await axios.get("http://localhost:5000/api/orders/mine", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setOrders(response.data.data || []);
  };

  useEffect(() => {
    if (token) loadOrders();
  }, [token]);

  return (
    <MainLayout>
      <section className="min-h-screen px-5 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel rounded-[1.5rem] p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="section-kicker text-[#92400e]">Order desk</p>
                <h1 className="mt-3 text-3xl font-black tracking-tight text-[#102018] sm:text-4xl">Track every purchase clearly</h1>
                <p className="mt-3 max-w-2xl leading-7 text-[#64756b]">A buyer-friendly order view with status, address, payment method, and total value kept easy to scan.</p>
              </div>
              <div className="rounded-2xl bg-[#fff4df] px-5 py-4 text-center">
                <p className="text-2xl font-black text-[#92400e]">{orders.length}</p>
                <p className="text-sm font-bold text-[#7c4a2d]">recent orders</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              {orders.map((order) => (
                <article key={order._id} className="quiet-card rounded-2xl p-5">
                  <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#64756b]">Order #{order._id.slice(-6)}</p>
                      <h2 className="mt-2 text-xl font-black text-[#102018]">{order.shippingAddress}</h2>
                    </div>
                    <span className="w-fit rounded-full bg-[#eaf4e8] px-4 py-2 text-sm font-bold text-[#244f32]">{order.status}</span>
                    <div className="rounded-2xl bg-white/75 px-5 py-3">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64756b]">Total</p>
                      <p className="text-xl font-black text-[#92400e]">${order.totalAmount}</p>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-[#244f32]/10 pt-4 text-sm font-semibold text-[#64756b]">
                    Payment: {order.paymentMethod || "Cash on Delivery"}
                  </div>
                </article>
              ))}

              {orders.length === 0 && (
                <div className="quiet-card rounded-2xl p-6">
                  <h2 className="text-xl font-black text-[#102018]">No orders yet.</h2>
                  <p className="mt-2 text-[#64756b]">Orders will appear here when marketplace purchasing is active.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
