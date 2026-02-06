export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-teal-800">ln</h1>
          <nav className="space-x-6 text-slate-600">
            <a href="#" className="hover:text-teal-700">Shop</a>
            <a href="#" className="hover:text-teal-700">About</a>
            <a href="#" className="hover:text-teal-700">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold text-teal-800 max-w-3xl">
          Medical Scrubs & Uniforms in South Africa
        </h2>

        <p className="mt-6 text-lg text-slate-600 max-w-2xl">
          Premium healthcare uniforms designed for comfort, durability,
          and long shifts. Fast nationwide delivery.
        </p>

        <button className="mt-10 px-8 py-4 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition">
          Shop Scrubs
        </button>
      </section>
    </main>
  );
}
