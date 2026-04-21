const features = [
  { title: "Live Training", desc: "Instructor-led sessions" },
  { title: "Certifications", desc: "Industry-recognized" },
  { title: "Scalable", desc: "For enterprises" },
];

export default function Features() {
  return (
    <section className="grid md:grid-cols-3 gap-6 p-10">
      {features.map((f, i) => (
        <div key={i} className="p-6 border rounded-lg">
          <h3 className="font-semibold text-lg">{f.title}</h3>
          <p className="text-gray-600">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}