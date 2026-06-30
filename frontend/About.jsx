export default function About() {
  return (
    <section className="min-h-screen bg-[#f8fbf4] px-6 py-16 text-[#102018]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2f7d45]">About AgriBrain</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
          A smarter agriculture commerce platform for farmers and buyers.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#64756b]">
          AgriBrain helps farmers manage farm details, publish crop listings, and connect with buyers through a clean digital marketplace. Buyers can discover fresh produce, compare listings, and track orders from one professional workspace.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["For farmers", "Manage farms, crops, budgets, product listings, and order flow."],
            ["For buyers", "Search fresh produce with farm source, pricing, and unit details."],
            ["AI-ready", "Support crop advice, product descriptions, buyer assistance, and insights."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-[#244f32]/10 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black">{title}</h2>
              <p className="mt-3 leading-7 text-[#64756b]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
