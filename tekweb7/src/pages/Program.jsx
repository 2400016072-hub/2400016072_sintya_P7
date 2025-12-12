import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Program() {
  return (
    <>
      <Navbar />
      <div className="px-10 py-20">
        <h1 className="text-3xl font-bold text-blue-700">Program</h1>
        <p className="mt-4 text-gray-600">
          Informasi lengkap mengenai kegiatan, kurikulum, dan program mahasiswa.
        </p>
      </div>
      <Footer />
    </>
  );
}