export default function Mission() {
  return (
    <section id="mission" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Trellis Exists
          </h2>
          <div className="w-24 h-1 bg-trellis-green mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-trellis-light/50 p-8 rounded-2xl border-l-4 border-trellis-green">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Individuals in recovery face incredible challenges in finding gainful employment. 
                When they do find work, it often involves demanding schedules and little skill training—environments 
                that are not conducive to recovery or developing crucial life skills.
              </p>
            </div>

            <div className="bg-gradient-to-br from-trellis-green/10 to-trellis-brown/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Trellis creates supportive employment opportunities that prioritize recovery while building 
                essential professional and life skills. We provide structured work environments, comprehensive 
                training, and pathways to sustainable careers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border-2 border-trellis-green/20 p-6 rounded-xl text-center hover:border-trellis-green/40 transition-colors">
              <div className="text-4xl font-bold text-trellis-green mb-2">5-6</div>
              <div className="text-sm text-gray-600">Hours per day max</div>
              <div className="text-xs text-gray-500 mt-1">Balanced schedule</div>
            </div>
            <div className="bg-white border-2 border-trellis-brown/20 p-6 rounded-xl text-center hover:border-trellis-brown/40 transition-colors">
              <div className="text-4xl font-bold text-trellis-brown mb-2">3+</div>
              <div className="text-sm text-gray-600">Enterprise types</div>
              <div className="text-xs text-gray-500 mt-1">Mechanic, Detail, Landscaping</div>
            </div>
            <div className="bg-white border-2 border-trellis-green/20 p-6 rounded-xl text-center hover:border-trellis-green/40 transition-colors col-span-2">
              <div className="text-4xl font-bold text-trellis-green mb-2">100%</div>
              <div className="text-sm text-gray-600">Focus on Recovery & Growth</div>
              <div className="text-xs text-gray-500 mt-1">Personal, professional, and spiritual development</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
