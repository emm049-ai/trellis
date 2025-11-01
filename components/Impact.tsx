export default function Impact() {
  const stats = [
    {
      number: "3",
      label: "Enterprise Types",
      description: "Mechanic shop, car detailing, and landscaping"
    },
    {
      number: "501(c)(3)",
      label: "Non-Profit Status",
      description: "IRS Form 1023 submitted, approval expected February 2026"
    },
    {
      number: "$130K",
      label: "First Year Goal",
      description: "Targeting opioid settlement funds and government support"
    },
    {
      number: "5-6",
      label: "Hours Per Day",
      description: "Maximum work hours to prioritize recovery and development"
    }
  ];

  const fundingLevels = [
    {
      level: "Baseline",
      amount: "$75,000",
      includes: [
        "Initial auto repair equipment",
        "2 months of wages for initial team",
        "2 months of operations"
      ]
    },
    {
      level: "Advancing",
      amount: "$100,000",
      includes: [
        "Everything in Baseline",
        "Additional tools",
        "6 months of salary for program director"
      ]
    },
    {
      level: "Aspirational",
      amount: "$125,000",
      includes: [
        "Everything in Advancing",
        "Full year of wages and benefits for program director"
      ]
    },
    {
      level: "Transformational",
      amount: "$250,000",
      includes: [
        "Everything in Aspirational",
        "Full-time executive director"
      ]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-trellis-light/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Impact
          </h2>
          <div className="w-24 h-1 bg-trellis-green mx-auto"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-100 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl md:text-5xl font-bold text-trellis-green mb-2">
                {stat.number}
              </div>
              <div className="text-sm font-semibold text-gray-900 mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-gray-600">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Funding Levels */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Startup Funding Levels
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fundingLevels.map((level, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 border-2 ${
                  index === 0
                    ? "border-trellis-green/30"
                    : index === 1
                    ? "border-trellis-green/50"
                    : index === 2
                    ? "border-trellis-green"
                    : "border-trellis-brown"
                } hover:shadow-xl transition-all transform hover:-translate-y-1`}
              >
                <div className="text-center mb-4">
                  <div className={`text-3xl font-bold mb-2 ${
                    index === 0
                      ? "text-trellis-green"
                      : index === 1
                      ? "text-trellis-green"
                      : index === 2
                      ? "text-trellis-green"
                      : "text-trellis-brown"
                  }`}>
                    {level.amount}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">{level.level}</h4>
                </div>
                <ul className="space-y-2">
                  {level.includes.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-700">
                      <svg className="w-4 h-4 text-trellis-green mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
