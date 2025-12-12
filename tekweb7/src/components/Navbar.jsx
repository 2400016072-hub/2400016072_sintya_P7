import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-4 border-b bg-white">
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="logo" className="w-8" />
        <h1 className="font-semibold text-lg">Ruang Ekspresi</h1>
      </div>

      <ul className="hidden md:flex gap-8 text-sm text-gray-700">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/program">Program</Link></li>
        <li><Link to="/testimonials">Testimonials</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}