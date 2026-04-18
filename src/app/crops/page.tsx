"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import CropCard, { Crop } from "@/components/crops/CropCard";
import { createClient } from "@/lib/supabase/client";

type SortOption = "name" | "price-asc" | "price-desc" | "newest" | "popular";
type Category = "all" | "vegetables" | "herbs" | "fruits" | "flowers";

const categories: { value: Category; label: string; emoji: string }[] = [
  { value: "all", label: "All Plants", emoji: "🌱" },
  { value: "vegetables", label: "Vegetables", emoji: "🥦" },
  { value: "herbs", label: "Herbs", emoji: "🌿" },
  { value: "fruits", label: "Fruits", emoji: "🍓" },
  { value: "flowers", label: "Flowers", emoji: "🌸" },
];

export default function CropsPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [sort, setSort] = useState<SortOption>("name");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    async function fetchCrops() {
      const supabase = createClient();
      const { data } = await supabase.from("crops").select("*");
      setCrops(data || []);
      setLoading(false);
    }
    fetchCrops();
  }, []);

  const filtered = useMemo(() => {
    let result = [...crops];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (category !== "all") {
      result = result.filter(
        (c) => c.category.toLowerCase() === category
      );
    }

    // Sort
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
      case "popular":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [crops, search, category, sort]);

  const clearSearch = () => setSearch("");

  return (
    <div className="min-h-screen pt-20 pb-16" style={{ backgroundColor: "var(--gray-bg)" }}>
      {/* Page Header */}
      <div
        className="py-12 text-white"
        style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Our Seedlings</h1>
          <p className="text-blue-200">
            {loading ? "Loading..." : `${crops.length} varieties available`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Search & Sort Bar */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, description, or category..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm border border-gray-200 focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                style={{ "--tw-ring-color": "var(--teal)" } as React.CSSProperties}
              />
              {search && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="px-4 py-2.5 rounded-xl text-sm border border-gray-200 focus:outline-none focus:ring-2 bg-white text-gray-700"
            >
              <option value="name">Sort: A–Z</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Category Sidebar */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } sm:block w-full sm:w-52 flex-shrink-0`}
          >
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-24">
              <h3 className="font-semibold text-sm text-gray-700 mb-3 uppercase tracking-wider">
                Category
              </h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      category === cat.value
                        ? "text-white"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                    style={
                      category === cat.value
                        ? { backgroundColor: "var(--navy)" }
                        : {}
                    }
                  >
                    <span>{cat.emoji}</span>
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Crops Grid */}
          <div className="flex-1 min-w-0">
            {/* Results count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                {loading ? (
                  "Loading seedlings..."
                ) : (
                  <>
                    Showing{" "}
                    <span className="font-semibold text-gray-800">
                      {filtered.length}
                    </span>{" "}
                    {filtered.length === 1 ? "variety" : "varieties"}
                    {search && (
                      <> for &ldquo;<span className="font-semibold">{search}</span>&rdquo;</>
                    )}
                  </>
                )}
              </p>
            </div>

            {loading ? (
              /* Loading skeleton */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl h-72 animate-pulse border border-gray-100"
                  />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              /* Empty state */
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">
                  No seedlings found
                </h3>
                <p className="text-gray-500 text-sm mb-4">
                  Try adjusting your search or filters
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("all");
                  }}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: "var(--teal)" }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((crop) => (
                  <CropCard key={crop.id} crop={crop} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
