"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call — connect to your backend as needed
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section
      className="py-16"
      style={{ background: "linear-gradient(135deg, var(--navy) 0%, #0f4c4c 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-5"
            style={{ backgroundColor: "rgba(13,148,136,0.3)" }}
          >
            <Mail className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Stay Updated on New Arrivals
          </h2>
          <p className="text-blue-200 mb-8">
            Get notified about seasonal seedlings, planting tips, and exclusive 
            offers for our subscribers. No spam, ever.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-3 text-white">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="text-lg font-medium">
                Thank you! You&apos;re now subscribed.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-3.5 rounded-xl text-gray-900 text-sm font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
                style={{ backgroundColor: "rgba(255,255,255,0.95)" }}
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 whitespace-nowrap"
                style={{ backgroundColor: "var(--teal)" }}
              >
                {loading ? "Subscribing..." : "Subscribe Free"}
              </button>
            </form>
          )}

          <p className="text-xs text-blue-300 mt-4">
            Join 1,200+ farmers who get our weekly growing tips newsletter.
          </p>
        </div>
      </div>
    </section>
  );
}
