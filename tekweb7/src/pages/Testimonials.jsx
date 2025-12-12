import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Testimonials() {
  return (
    <>
      <Navbar />
      <div className="px-10 py-20">
        <h1 className="text-3xl font-bold text-blue-700">Testimonials</h1>
        <p className="mt-4 text-gray-600">
          Berisi testimoni dari mahasiswa peserta Ruang Ekspresi.
        </p>
      </div>
      <Footer />
    </>
  );
}