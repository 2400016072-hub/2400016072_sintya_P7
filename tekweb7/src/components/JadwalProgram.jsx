export default function JadwalProgram() {
  return (
    <section className="px-10 py-14">
      <h2 className="text-center text-2xl font-bold text-blue-700">
        Jadwal & Program Kegiatan
      </h2>

      <div className="bg-white shadow p-8 mt-10 rounded-xl">
        <div className="text-center text-gray-600 text-sm mb-6">
          Setiap Sabtu
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-100 p-5 rounded-lg">
            <h4 className="font-semibold">09:00 - 12:00 WIB</h4>
            <p className="text-sm text-gray-600">Workshop & Kelas Diskusi</p>
          </div>

          <div className="bg-blue-100 p-5 rounded-lg">
            <h4 className="font-semibold">13:00 - 17:00 WIB</h4>
            <p className="text-sm text-gray-600">Kolaborasi Proyek</p>
          </div>

          <div className="bg-yellow-100 p-5 rounded-lg">
            <h4 className="font-semibold">19:00 - Selesai</h4>
            <p className="text-sm text-gray-600">Evaluasi & Mentoring</p>
          </div>
        </div>
      </div>
    </section>
  );
}