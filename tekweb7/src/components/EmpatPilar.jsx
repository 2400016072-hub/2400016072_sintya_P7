const pillarData = [
  {
    title: "Ideation",
    text: "Mengembangkan ide kreatif melalui sesi interaktif berbasis kolaborasi.",
    color: "bg-yellow-200",
  },
  {
    title: "Creation",
    text: "Mewujudkan ide kreatif melalui proyek yang sistematis dan terarah.",
    color: "bg-green-200",
  },
  {
    title: "Collaboration",
    text: "Kolaborasi lintas disiplin demi hasil yang komprehensif dan kreatif.",
    color: "bg-blue-200",
  },
  {
    title: "Guidance & Support",
    text: "Pendampingan mentor bagi mahasiswa untuk menyelesaikan proyek.",
    color: "bg-red-200",
  },
];

export default function EmpatPilar() {
  return (
    <section className="px-10 py-14">
      <h2 className="text-center text-2xl font-bold text-blue-700">
        Empat Pilar Ruang Ekspresi
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
        {pillarData.map((item, i) => (
          <div key={i} className={`${item.color} p-6 rounded-xl shadow`}>
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-sm text-gray-700 mt-2">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}