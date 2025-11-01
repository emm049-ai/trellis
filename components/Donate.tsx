"use client";

import { useState } from "react";

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<string>("");

  const quickAmounts = ["$25", "$50", "$100", "$250", "$500", "Other"];

  return (
    <section id="donate" className="py-24 bg-gradient-to-br from-trellis-green to-trellis-brown text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Support Our Mission
          </h2>
          <p className="text-xl opacity-95 max-w-2xl mx-auto">
            Your contribution helps us provide meaningful employment opportunities and 
            comprehensive training for individuals in recovery.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
          <h3 className="text-2xl font-semibold mb-6 text-center">Make a Donation</h3>
          
          <div className="space-y-6">
            {/* Quick Amount Buttons */}
            <div>
              <label className="block text-sm font-medium mb-3 opacity-90">
                Select an Amount
              </label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {quickAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount === "Other" ? "" : amount)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      selectedAmount === amount
                        ? "bg-white text-trellis-green"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/30"
                    }`}
                  >
                    {amount}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount Input */}
            {selectedAmount === "" && (
              <div>
                <label className="block text-sm font-medium mb-2 opacity-90">
                  Enter Custom Amount
                </label>
                <input
                  type="text"
                  placeholder="$0.00"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
            )}

            {/* Contact Information */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 opacity-90">
                  First Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 opacity-90">
                  Last Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 opacity-90">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="john@example.com"
              />
            </div>

            {/* Submit Button */}
            <button className="w-full bg-white text-trellis-green py-4 rounded-lg font-bold text-lg hover:bg-white/90 transition-all transform hover:scale-[1.02] shadow-lg">
              Continue to Payment
            </button>

            <p className="text-center text-sm opacity-80">
              Trellis is a 501(c)(3) organization. Your donation is tax-deductible.
              <br />
              <span className="mt-2 block">
                For corporate partnerships or large donations, please contact us directly.
              </span>
            </p>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-3xl mb-3">🏛️</div>
            <h4 className="font-semibold mb-2">Government Funding</h4>
            <p className="text-sm opacity-90">
              Targeting opioid settlement funds and PA Work Opportunity Tax Credits
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-3xl mb-3">🏢</div>
            <h4 className="font-semibold mb-2">Corporate CSR</h4>
            <p className="text-sm opacity-90">
              Partner with us through corporate social responsibility programs
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-3xl mb-3">🤝</div>
            <h4 className="font-semibold mb-2">Partnerships</h4>
            <p className="text-sm opacity-90">
              Contact us about business partnerships and collaboration opportunities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
