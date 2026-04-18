"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

const featuredCrops = [
  {
    name: "Tomato Seedlings",
    category: "Vegetables",
    price: 2.5,
    emoji: "🍅",
    rating: 4.8,
    stock: "In Stock",
    stockColor: "text-green-600 bg-green-50",
    desc: "Healthy Roma & Cherry tomato seedlings, 4-6 weeks old, ready for transplanting",
  },
  {
    name: "Basil Plants",
    category: "Herbs",
    price: 1.75,
    emoji: "🌿",
    rating: 4.9,
    stock: "In Stock",
    stockColor: "text-green-600 bg-green-50",
    desc: "Aromatic sweet basil plants, bushy and vigorous, perfect for kitchen gardens",
  },
  {
    name: "Bell Pepper",
    category: "Vegetables",
    price: 3.0,
    emoji: "🫑",
    rating: 4.7,
    stock: "Low Stock",
    stockColor: "text-amber-600 bg-amber-50",
    desc: "Mixed color bell pepper seedlings — red, yellow, and green varieties available",
  },
  {
    name: "Strawberry Plants",
    category: "Fruits",
    price: 4.5,
    emoji: "🍓",
    rating: 4.9,
    stock: "In Stock",
    stockColor: "text-green-600 bg-green-50",
    desc: "Everbearing strawberry runners that produce fruit in the first season",
  },
  {
    name: "Mint Plants",
    category: "Herbs",
    price: 1.5,
    emoji: "🌱",
    rating: 4.6,
    stock: "In Stock",
    stockColor: "text-green-600 bg-green-50",
    desc: "Spearmint and peppermint varieties, vigorous growers perfect for pots or beds",
  },
  {
    name: "Cucumber Seedlings",
    category: "Vegetables",
    price: 2.75,
    emoji: "🥒",
    rating: 4.7,
    stock: "In Stock",
    stockColor: "text-green-600 bg-green-50",
    desc: "Bush cucumber variety with compact growth, ideal for small farms and gardens",
  },
];

export default function FeaturedCrops() {
  return (
    <section className="section-padding bg-gray-50" id="featured">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--teal)" }}
          >
            Our Products
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
            style={{ color: "var(--navy)" }}
          >
            Featured Seedlings
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Hand-picked varieties known for high germination rates, strong growth,
            and excellent yields. All plants are nursery-fresh.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featuredCrops.map((crop, i) => (
            <div
              key={crop.name}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover group"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Card Image Area */}
              <div
                className="h-36 flex items-center justify-center relative"
                style={{ backgroundColor: "var(--gray-bg)" }}
              >
                <span className="text-6xl">{crop.emoji}</span>
                <span
                  className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full ${crop.stockColor}`}
                >
                  {crop.stock}
                </span>
                <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full bg-white text-gray-600 border border-gray-200">
                  {crop.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3
                    className="font-bold text-base"
                    style={{ color: "var(--navy)" }}
                  >
                    {crop.name}
                  </h3>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-semibold text-gray-600">
                      {crop.rating}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{crop.desc}</p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-xl font-bold"
                    style={{ color: "var(--teal)" }}
                  >
                    ₹{crop.price.toFixed(2)}
                    <span className="text-xs text-gray-400 font-normal"> /plant</span>
                  </span>
                  <Link
                    href="/contact"
                    className="text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:opacity-90 text-white"
                    style={{ backgroundColor: "var(--navy)" }}
                  >
                    Order
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center">
          <Link
            href="/crops"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--navy)" }}
          >
            View All Seedlings
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
