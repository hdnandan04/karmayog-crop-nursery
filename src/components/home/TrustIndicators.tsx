export default function TrustIndicators() {
  const stats = [
    { value: "15+", label: "Years in Business", icon: "🏆" },
    { value: "500+", label: "Satisfied Farmers", icon: "👨‍🌾" },
    { value: "50+", label: "Crop Varieties", icon: "🌱" },
    { value: "10,000+", label: "Plants Delivered", icon: "🚚" },
    { value: "98%", label: "Germination Rate", icon: "✅" },
  ];

  const certifications = [
    "Government Certified Nursery",
    "ISO 9001:2015 Certified",
    "Organic Farming Practices",
    "Maharashtra Farmers Trust",
  ];

  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div
                className="text-2xl md:text-3xl font-bold mb-1"
                style={{ color: "var(--navy)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium text-gray-600"
              style={{ borderColor: "var(--teal)", color: "var(--navy)" }}
            >
              <span style={{ color: "var(--teal)" }}>✓</span>
              {cert}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
