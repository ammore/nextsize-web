export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#1C2B1A]">

      {/* Nav */}
      <nav className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#2D5016] font-semibold text-lg tracking-tight">Next Size</span>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-16 pb-24 max-w-3xl mx-auto text-center">
        <h1 className="text-5xl font-bold leading-tight tracking-tight mb-6">
          Stop buying what you already have.
        </h1>
        <p className="text-xl text-[#4A6741] leading-relaxed mb-10 max-w-xl mx-auto">
          Next Size tracks your kids&apos; clothing inventory and shows you exactly what to grab next time you&apos;re thrifting or scrolling Poshmark — nothing more, nothing less.
        </p>
        <div className="flex flex-col items-center gap-4">
          <a
            href="https://app.nextsize.clothing"
            className="bg-[#2D5016] text-[#F5F0E8] px-8 py-4 rounded-xl text-base font-semibold hover:bg-[#3a6b1e] transition-colors"
          >
            Try it on web — it&apos;s free
          </a>
          <p className="text-sm text-[#8A9E84]">iOS & Android coming soon</p>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="border-t border-[#D8D0C0]" />
      </div>

      {/* How it works */}
      <section className="px-6 py-24 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 tracking-tight">How it works</h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[#2D5016] text-[#F5F0E8] flex items-center justify-center text-lg font-bold mx-auto mb-4">1</div>
            <h3 className="font-semibold text-lg mb-2">Log what you have</h3>
            <p className="text-[#4A6741] text-sm leading-relaxed">Quickly add clothing items by voice or manually — brand, size, condition, source.</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[#2D5016] text-[#F5F0E8] flex items-center justify-center text-lg font-bold mx-auto mb-4">2</div>
            <h3 className="font-semibold text-lg mb-2">Set your kid&apos;s size</h3>
            <p className="text-[#4A6741] text-sm leading-relaxed">Tell Next Size what size they&apos;re in now. It looks ahead so you&apos;re always buying into the right window.</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[#2D5016] text-[#F5F0E8] flex items-center justify-center text-lg font-bold mx-auto mb-4">3</div>
            <h3 className="font-semibold text-lg mb-2">See your gaps</h3>
            <p className="text-[#4A6741] text-sm leading-relaxed">Get a clear list of what&apos;s missing — sorted by priority so you know exactly what to hunt for.</p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="border-t border-[#D8D0C0]" />
      </div>

      {/* Who it's for */}
      <section className="px-6 py-24 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6 tracking-tight">Built for families who buy smart</h2>
        <p className="text-center text-[#4A6741] text-lg leading-relaxed max-w-xl mx-auto">
          If you thrift, shop Poshmark, or stock up at end-of-season sales — Next Size keeps you from buying duplicates and missing the stuff that actually matters.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {["Thrift store regulars", "Poshmark & eBay shoppers", "Buy-ahead planners"].map((tag) => (
            <div key={tag} className="bg-[#E8E0D0] rounded-xl px-5 py-4 text-center text-sm font-medium text-[#2D5016]">
              {tag}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 border-t border-[#D8D0C0] text-center text-sm text-[#8A9E84]">
        © {new Date().getFullYear()} Next Size. Made for mountain families.
      </footer>

    </main>
  );
}
