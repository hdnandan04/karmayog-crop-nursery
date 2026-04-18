"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Patil",
    role: "Vegetable Farmer, Nashik",
    avatar: "RP",
    rating: 5,
    text: "Been ordering tomato and pepper seedlings from GreenRoots for 3 years now. The germination rate is consistently above 95%. Their plants are strong, disease-free, and worth every rupee.",
    crops: "Tomato, Pepper, Cucumber",
  },
  {
    name: "Sunita Deshmukh",
    role: "Home Garden Enthusiast, Pune",
    avatar: "SD",
    rating: 5,
    text: "I ordered a mix of herb plants for my terrace garden. They arrived well-packed and healthy. Within 2 weeks they were thriving! The mint and basil especially have been prolific.",
    crops: "Basil, Mint, Coriander",
  },
  {
    name: "Anand Kulkarni",
    role: "Organic Farm Owner, Satara",
    avatar: "AK",
    rating: 5,
    text: "GreenRoots understands organic farming. Their seedlings are grown without harmful chemicals and they always provide excellent care instructions. Highly recommended for organic farms.",
    crops: "Mixed Vegetables, Herbs",
  },
  {
    name: "Priya Sharma",
    role: "School Garden Project, Nashik",
    avatar: "PS",
    rating: 4,
    text: "We ordered 200 seedlings for our school's kitchen garden project. The team was incredibly helpful, provided bulk discounts, and even visited to give planting advice. Amazing service!",
    crops: "Tomato, Lettuce, Herbs",
  },
  {
    name: "Mahesh Jadhav",
    role: "Commercial Farmer, Ahmednagar",
    avatar: "MJ",
    rating: 5,
    text: "I've tried many nurseries over the years. GreenRoots stands out for consistent quality and reliability. They always deliver on time and their strawberry plants have the best yield I've seen.",
    crops: "Strawberry, Chili, Capsicum",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const testimonial = testimonials[current];

  return (
    <section
      className="section-padding"
      style={{ backgroundColor: "var(--gray-bg)" }}
      id="testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--teal)" }}
          >
            Customer Reviews
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
            style={{ color: "var(--navy)" }}
          >
            What Our Farmers Say
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Real reviews from farmers and gardeners who trust GreenRoots for
            their seedling needs.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 relative">
            {/* Quote icon */}
            <Quote
              className="absolute top-6 right-6 w-10 h-10 opacity-10"
              style={{ color: "var(--navy)" }}
            />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < testimonial.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
                />
              ))}
            </div>

            {/* Text */}
            <blockquote className="text-lg text-gray-700 leading-relaxed mb-8 italic">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: "var(--navy)" }}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--teal)" }}>
                    Grows: {testimonial.crops}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i === current ? "var(--teal)" : "#D1D5DB",
                    transform: i === current ? "scale(1.25)" : "scale(1)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
