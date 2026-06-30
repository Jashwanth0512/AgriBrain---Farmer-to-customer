import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 border-b border-[#244f32]/10 bg-[#fbfdf8]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#244f32] text-sm font-black text-[#f7d77a] shadow-lg shadow-emerald-900/10">
            AB
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-[#102018]">AgriBrain</p>
            <p className="text-xs font-medium text-[#64756b]">Farmers to buyers</p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 text-sm font-semibold text-[#4f6357] md:flex">
          <Link to="/" className="rounded-full px-3 py-2 transition hover:bg-[#eaf4e8] hover:text-[#244f32]">Home</Link>
          <Link to="/marketplace" className="rounded-full px-3 py-2 transition hover:bg-[#fff4df] hover:text-[#92400e]">Marketplace</Link>

          {user ? (
            <>
              <Link to="/dashboard" className="rounded-full px-3 py-2 transition hover:bg-[#eaf4e8] hover:text-[#244f32]">Dashboard</Link>
              {user.role !== "buyer" && (
                <>
                  <Link to="/farms" className="rounded-full px-3 py-2 transition hover:bg-[#eaf4e8] hover:text-[#244f32]">Farms</Link>
                  <Link to="/products" className="rounded-full px-3 py-2 transition hover:bg-[#eaf4e8] hover:text-[#244f32]">Products</Link>
                </>
              )}
              <Link to="/orders" className="rounded-full px-3 py-2 transition hover:bg-[#fff4df] hover:text-[#92400e]">Orders</Link>
              <button onClick={logout} className="rounded-full border border-[#244f32]/15 px-4 py-2 transition hover:border-[#244f32]/30 hover:bg-white hover:text-[#244f32]">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-3 py-2 transition hover:bg-[#eaf4e8] hover:text-[#244f32]">Login</Link>
              <Link to="/register" className="primary-action px-4 py-2 font-bold">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
