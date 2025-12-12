import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import EmpatPilar from "../components/EmpatPilar";
import JadwalProgram from "../components/JadwalProgram";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <EmpatPilar />
      <JadwalProgram />
      <Footer />
    </>
  );
}