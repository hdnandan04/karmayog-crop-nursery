"use client";

import Link from "next/link";
import { ArrowRight, Leaf, TrendingUp, Shield } from "lucide-react";

const leaves = [
  { width: 24, height: 24, top: "10%", left: "5%", rotate: 45 },
  { width: 40, height: 40, top: "20%", left: "80%", rotate: 120 },
  { width: 30, height: 30, top: "50%", left: "15%", rotate: 200 },
  { width: 50, height: 50, top: "70%", left: "70%", rotate: 90 },
  { width: 22, height: 22, top: "85%", left: "40%", rotate: 300 },
  { width: 35, height: 35, top: "30%", left: "55%", rotate: 160 },
  { width: 28, height: 28, top: "60%", left: "90%", rotate: 240 },
  { width: 45, height: 45, top: "5%", left: "35%", rotate: 75 },
];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(135deg, #1F3A5F 0%, #0f4c4c 50%, #0D9488 100%)",
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10"
          style={{ backgroundColor: "#0D9488" }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-10"
          style={{ backgroundColor: "#0D9488" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ border: "2px solid white" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-5"
          style={{ border: "2px solid white" }}
        />
        {/* Fixed leaf pattern - no Math.random() */}
        {leaves.map((leaf, i) => (
          <Leaf
            key={i}
            className="absolute text-white opacity-5"
            style={{
              width: leaf.width,
              height: leaf.height,
              top: leaf.top,
              left: leaf.left,
              transform: `rotate(${leaf.rotate}deg)`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white animate-fade-in-up">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{
                backgroundColor: "rgba(13,148,136,0.3)",
                border: "1px solid rgba(13,148,136,0.5)",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              🌱 Fresh Seedlings Available — Season 2024
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Grow Fresh,{" "}
              <span style={{ color: "#14B8A8" }}>Grow Strong</span>
              <br />
              With Our Nursery
            </h1>

            <p className="text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "#BFDBFE" }}>
              Premium quality crop seedlings sourced from trusted farms. We
              deliver healthy, vigorous plants ready for transplanting — straight
              to your farm or garden.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/crops"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                style={{ backgroundColor: "#0D9488" }}
              >
                Browse Seedlings
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-semibold text-white transition-all duration-200 hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.3)" }}
              >
                Get a Quote
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: TrendingUp, value: "500+", label: "Happy Farmers" },
                { icon: Leaf, value: "50+", label: "Crop Varieties" },
                { icon: Shield, value: "15+", label: "Years Experience" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Icon className="w-4 h-4" style={{ color: "#14B8A8" }} />
                    <span className="text-2xl font-bold text-white">{value}</span>
                  </div>
                  <span className="text-xs" style={{ color: "#93C5FD" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Feature Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in-up delay-300">
            {[
              {
                emoji: "🍅",
                name: "Tomato Seedlings",
                desc: "Roma & Cherry varieties",
                price: "₹2.50/plant",
                badge: "Best Seller",
                badgeColor: "#0D9488",
              },
              {
                emoji: "🌿",
                name: "Herb Plants",
                desc: "Basil, Mint, Coriander",
                price: "₹1.75/plant",
                badge: "Fresh Stock",
                badgeColor: "#16a34a",
              },
              {
                emoji: "🌶️",
                name: "Pepper Seedlings",
                desc: "Bell & Chili varieties",
                price: "₹3.00/plant",
                badge: "Popular",
                badgeColor: "#d97706",
              },
              {
                emoji: "🍓",
                name: "Strawberry Plants",
                desc: "Everbearing runners",
                price: "₹4.50/plant",
                badge: "Premium",
                badgeColor: "#7c3aed",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-5 transition-all duration-300 cursor-pointer hover:bg-white/15"
                style={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <div className="text-3xl mb-3">{item.emoji}</div>
                <div
                  className="text-xs font-semibold px-2 py-1 rounded-full inline-block mb-2 text-white"
                  style={{ backgroundColor: item.badgeColor }}
                >
                  {item.badge}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{item.name}</h3>
                <p className="text-xs mb-2" style={{ color: "#93C5FD" }}>{item.desc}</p>
                <p className="text-white font-bold text-sm">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}