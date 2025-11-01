export default function Team() {
  const leadership = [
    { role: "President", name: "Charles Kim" },
    { role: "Secretary", name: "Vince Anselmo" },
    { role: "Treasurer", name: "Curtis Nicholls" },
  ];

  const boardMembers = [
    { name: "Billy Robel" },
    { name: "Drew Lahr" },
  ];

  const affiliates = [
    { name: "Shawnee Robel" },
    { name: "Ben Herrold" },
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Dedicated leadership committed to supporting recovery and building stronger communities
          </p>
          <div className="w-24 h-1 bg-trellis-green mx-auto"></div>
        </div>

        <div className="space-y-16">
          {/* Leadership */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Leadership</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {leadership.map((person, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-trellis-light/50 to-white p-8 rounded-xl text-center border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-trellis-brown to-trellis-green rounded-full flex items-center justify-center text-white text-3xl font-bold">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{person.name}</h4>
                  <p className="text-trellis-green font-medium">{person.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Board Members */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Board Members</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {boardMembers.map((person, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl text-center border-2 border-trellis-green/20 hover:border-trellis-green/40 transition-colors"
                >
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-trellis-green/20 to-trellis-brown/20 rounded-full flex items-center justify-center text-trellis-green text-2xl font-bold">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{person.name}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Affiliates */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Affiliates</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {affiliates.map((person, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl text-center border-2 border-trellis-brown/20 hover:border-trellis-brown/40 transition-colors"
                >
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-trellis-brown/20 to-trellis-green/20 rounded-full flex items-center justify-center text-trellis-brown text-2xl font-bold">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{person.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
