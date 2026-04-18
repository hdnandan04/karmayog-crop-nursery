export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "🔍",
      title: "Browse & Choose",
      desc: "Explore our catalog of 50+ crop varieties. Filter by category, season, or price. Each listing includes care tips and yield information.",
    },
    {
      number: "02",
      icon: "📞",
      title: "Place Your Order",
      desc: "Contact us via phone, WhatsApp, or our online form. We'll confirm availability, pricing, and your preferred delivery date.",
    },
    {
      number: "03",
      icon: "🌱",
      title: "We Prepare Fresh",
      desc: "Your seedlings are carefully selected and prepared on the day of dispatch. We pack them to ensure safe transport and minimal stress.",
    },
    {
      number: "04",
      icon: "🚚",
      title: "Delivered to You",
      desc: "We deliver directly to your farm or doorstep across Nashik district. Same-day delivery available for local orders.",
    },
  ];

  return (
    <section className="section-padding bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--teal)" }}
          >
            Simple Process
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
            style={{ color: "var(--navy)" }}
          >
            How It Works
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Getting fresh seedlings from our nursery to your farm is simple, 
            fast, and reliable — every time.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop only) */}
          <div
            className="absolute top-12 left-[12.5%] right-[12.5%] h-0.5 hidden lg:block"
            style={{ backgroundColor: "var(--gray-bg)" }}
          />

          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center group">
              {/* Step number circle */}
              <div className="flex items-center justify-center mb-4">
                <div
                  className="w-20 h-20 rounded-full flex flex-col items-center justify-center font-bold text-lg relative z-10 transition-all duration-300 group-hover:scale-105 shadow-sm"
                  style={{
                    backgroundColor: i % 2 === 0 ? "var(--navy)" : "var(--teal)",
                    color: "white",
                  }}
                >
                  <span className="text-2xl mb-0.5">{step.icon}</span>
                  <span className="text-xs opacity-70">{step.number}</span>
                </div>
              </div>

              <h3
                className="font-bold text-lg mb-3"
                style={{ color: "var(--navy)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="mt-16 rounded-2xl p-8 md:p-12 text-center text-white"
          style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)" }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to Start Growing?
          </h3>
          <p className="text-blue-200 mb-6 max-w-md mx-auto">
            Order today and we&apos;ll have your seedlings ready within 24-48 hours.
            Minimum order: 10 plants.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold bg-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{ color: "var(--navy)" }}
          >
            Contact Us Today →
          </a>
        </div>
      </div>
    </section>
  );
}
