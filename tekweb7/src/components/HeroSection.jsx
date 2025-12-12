export default function HeroSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 px-10 py-16 gap-10">
      <div>
        <h1 className="text-4xl font-bold text-blue-700 leading-snug">
          RUANG EKSPRESI : Wadah kreatif & Kompetitif Mahasiswa
        </h1>

        <div className="flex gap-3 mt-4">
          <span className="bg-yellow-200 px-4 py-1 rounded-full text-sm">Kreasi</span>
          <span className="bg-green-200 px-4 py-1 rounded-full text-sm">Creadah</span>
          <span className="bg-blue-200 px-4 py-1 rounded-full text-sm">Kolaborasi</span>
          <span className="bg-red-200 px-4 py-1 rounded-full text-sm">Support</span>
        </div>
      </div>

      <img src="/assets/hero.jpg" className="rounded-xl shadow-lg" alt="hero" />
    </section>
  );
}