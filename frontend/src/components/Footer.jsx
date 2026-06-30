export default function Footer() {
  return (
    <footer className="border-t border-[#244f32]/10 bg-[#102018] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-lg font-bold">AgriBrain</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">A professional operating layer for growers, buyers, fresh inventory, and dependable agri trade.</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f7d77a]">Farmer Tools</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>Farm portfolio planning</li>
            <li>Crop-ready product listings</li>
            <li>Order and stock visibility</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f7d77a]">Buyer Trust</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>Verified farm sourcing</li>
            <li>Clear price and unit details</li>
            <li>Copyright 2026 AgriBrain</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
