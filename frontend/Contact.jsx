export default function Contact() {
  return (
    <section className="min-h-screen bg-[#f8fbf4] px-6 py-16 text-[#102018]">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#92400e]">Contact</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
          Get in touch with AgriBrain.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#64756b]">
          Use this page as a starting point for future support, sales, or partnership contact features.
        </p>

        <div className="mt-10 rounded-2xl border border-[#244f32]/10 bg-white p-6 shadow-sm">
          <form className="grid gap-4">
            <input className="rounded-2xl border border-[#244f32]/15 bg-[#f8fbf4] px-4 py-3 outline-none focus:border-[#16a34a]" placeholder="Full name" />
            <input className="rounded-2xl border border-[#244f32]/15 bg-[#f8fbf4] px-4 py-3 outline-none focus:border-[#16a34a]" placeholder="Email address" type="email" />
            <textarea className="min-h-32 rounded-2xl border border-[#244f32]/15 bg-[#f8fbf4] px-4 py-3 outline-none focus:border-[#16a34a]" placeholder="Message" />
            <button type="button" className="rounded-2xl bg-[#244f32] px-5 py-3 font-bold text-white">
              Submit message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
