import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="px-10 py-20">
        <h1 className="text-3xl font-bold text-blue-700">About</h1>
        <p className="mt-4 text-gray-600">
          Halaman ini berisi informasi mengenai Ruang Ekspresi dan tujuan program.
        </p>
      </div>
      <Footer />
    </>
  );
}