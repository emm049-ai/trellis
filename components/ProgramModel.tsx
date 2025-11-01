export default function ProgramModel() {
  const programAreas = [
    {
      title: "Fee-for-Service Enterprises",
      icon: "🏭",
      description: "Trellis operates its own businesses—mechanic shop, car detailing, and landscaping/contracting—giving us control over schedules and training environments.",
      details: [
        "Controlled hours (max 5-6 per day)",
        "Time for personal and professional development",
        "Revenue reinvested into new enterprises"
      ]
    },
    {
      title: "Workforce Training",
      icon: "👨‍🏫",
      description: "Comprehensive apprenticeship-based training in both industry skills and professional development.",
      details: [
        "Industry Skills: Master-apprentice model",
        "Professional Skills: Teamwork, communication, resume building, interviewing",
        "Hands-on, practical learning"
      ]
    },
    {
      title: "Life Skills Development",
      icon: "🌱",
      description: "Essential skills for sustainable recovery and personal growth.",
      details: [
        "Financial literacy",
        "Emotional intelligence",
        "Recovery and relapse prevention",
        "Conflict resolution",
        "Time management"
      ]
    },
    {
      title: "Partnerships",
      icon: "🤝",
      description: "Collaborating with local businesses and non-profits to create pathways to full-time employment.",
      details: [
        "Local business partnerships",
        "Skill gap identification",
        "Transition pathways to full-time work",
        "Non-profit collaboration"
      ]
    }
  ];

  return (
    <section id="program" className="py-24 bg-gradient-to-b from-white to-trellis-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Program Model
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            A comprehensive approach to supporting recovery through structured employment and development
          </p>
          <div className="w-24 h-1 bg-trellis-green mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {programAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="text-5xl">{area.icon}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {area.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {area.description}
                  </p>
                  <ul className="space-y-2">
                    {area.details.map((detail, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-600">
                        <svg className="w-5 h-5 text-trellis-green mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-trellis-green to-trellis-brown rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">A Holistic Approach</h3>
            <p className="text-lg md:text-xl leading-relaxed opacity-95">
              Our program integrates meaningful work with comprehensive training and support, creating an 
              environment where recovery and professional growth go hand in hand. We believe that sustainable 
              employment is built on a foundation of personal development, practical skills, and community support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
