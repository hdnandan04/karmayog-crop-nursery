"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageCircle, CheckCircle, Send } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const businessHours = [
  { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 4:00 PM" },
  { day: "Sunday", hours: "9:00 AM – 1:00 PM" },
];

const contactMethods = [
  { icon: Phone, label: "Call / WhatsApp", value: "+91 80551 07020 / +91 75172 11851", href: "tel:+918055107020", color: "#0D9488" },
{ icon: Mail, label: "Email Us", value: "karmayognursery@gmail.com", href: "mailto:karmayognursery@gmail.com", color: "#1F3A5F" },
{ icon: MapPin, label: "Visit Nursery", value: "Nashik, Maharashtra — View on Maps", href: "https://maps.app.goo.gl/tz2aV5rb4RD1ibq48", color: "#dc2626" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: dbError } = await supabase
        .from("contact_messages")
        .insert([form]);

      if (dbError) throw dbError;

      setSuccess(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError("Something went wrong. Please try again or call us directly.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Page Header */}
      <div
        className="py-12 text-white"
        style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Get in Touch</h1>
          <p className="text-blue-200 max-w-md mx-auto">
            Have a question about our seedlings? Want to place a bulk order?
            We&apos;re here to help — reach out anytime.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Methods */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-lg mb-5" style={{ color: "var(--navy)" }}>
                Contact Information
              </h2>
              <div className="space-y-5">
                {contactMethods.map(({ icon: Icon, label, value, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-start gap-4 group hover:opacity-80 transition-opacity"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-medium mb-0.5">{label}</div>
                      <div className="text-sm font-semibold text-gray-800 group-hover:underline">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Clock className="w-5 h-5" style={{ color: "var(--teal)" }} />
                <h2 className="font-bold text-lg" style={{ color: "var(--navy)" }}>
                  Business Hours
                </h2>
              </div>
              <div className="space-y-3">
                {businessHours.map(({ day, hours }) => (
                  <div key={day} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{day}</span>
                    <span className="font-semibold text-gray-800">{hours}</span>
                  </div>
                ))}
              </div>
              <div
                className="mt-4 p-3 rounded-xl text-xs text-center font-medium"
                style={{ backgroundColor: "rgba(13,148,136,0.08)", color: "var(--teal)" }}
              >
                🟢 We are currently open
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="font-bold text-lg mb-4" style={{ color: "var(--navy)" }}>
                Follow Us
              </h2>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: "Facebook", color: "#1877f2" },
                  { icon: Instagram, label: "Instagram", color: "#e4405f" },
                  { icon: MessageCircle, label: "WhatsApp", color: "#25d366" },
                ].map(({ icon: Icon, label, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all"
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
              <h2 className="font-bold text-xl mb-2" style={{ color: "var(--navy)" }}>
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>

              {success ? (
                <div className="text-center py-12">
                  <CheckCircle
                    className="w-14 h-14 mx-auto mb-4"
                    style={{ color: "var(--teal)" }}
                  />
                  <h3 className="text-xl font-bold mb-2" style={{ color: "var(--navy)" }}>
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 mb-5">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                    style={{ backgroundColor: "var(--teal)" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name & Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 bg-white text-gray-700 transition-all"
                    >
                      <option value="">Select a topic...</option>
                      <option value="order">Place an Order</option>
                      <option value="bulk">Bulk Order Inquiry</option>
                      <option value="availability">Check Availability</option>
                      <option value="care">Plant Care Advice</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us what you need — crop type, quantity, delivery location, etc."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:opacity-90 hover:shadow-md disabled:opacity-50"
                    style={{ backgroundColor: "var(--navy)" }}
                  >
                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
