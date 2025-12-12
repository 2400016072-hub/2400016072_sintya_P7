import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />
      <div className="px-10 py-20">
        <h1 className="text-3xl font-bold text-blue-700">Contact</h1>
        <p className="mt-4 text-gray-600">
          Hubungi tim Ruang Ekspresi melalui email atau media sosial.
        </p>
      </div>
      <Footer />
    </>
  );
}
