export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10 px-10 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold mb-2">Ruang Ekspresi</h3>
          <p className="text-sm text-blue-100">
            Wadah kreatif mahasiswa untuk berkolaborasi dan mengembangkan potensi.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Quick Links</h3>
          <ul className="text-sm text-blue-100">
            <li><a href="/program">Program</a></li>
            <li><a href="/testimonials">Testimonials</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Contact</h3>
          <p className="text-sm text-blue-100">ruang@ekspresi.com</p>
        </div>
      </div>
    </footer>
  );
}