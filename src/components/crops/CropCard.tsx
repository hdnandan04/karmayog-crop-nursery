import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { getStockStatus } from "@/lib/utils";

export interface Crop {
  id: string;
  name: string;
  category: string;
  price: number;
  stock_quantity: number;
  description: string;
  image_url?: string;
  rating?: number;
  is_featured?: boolean;
  created_at: string;
}

const categoryEmojis: Record<string, string> = {
  vegetables: "🥦",
  herbs: "🌿",
  fruits: "🍓",
  flowers: "🌸",
  default: "🌱",
};

interface CropCardProps {
  crop: Crop;
}

export default function CropCard({ crop }: CropCardProps) {
  const stock = getStockStatus(crop.stock_quantity);
  const emoji = categoryEmojis[crop.category.toLowerCase()] || categoryEmojis.default;

  const stockBadgeClass =
    stock.color === "green"
      ? "text-green-700 bg-green-50 border-green-200"
      : stock.color === "yellow"
      ? "text-amber-700 bg-amber-50 border-amber-200"
      : "text-red-700 bg-red-50 border-red-200";

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover flex flex-col group">
      {/* Image Area */}
      <div
        className="h-40 flex items-center justify-center relative"
        style={{ backgroundColor: "var(--gray-bg)" }}
      >
        {crop.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={crop.image_url}
            alt={crop.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-6xl">{emoji}</span>
        )}

        {/* Badges */}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full border ${stockBadgeClass}`}
        >
          {stock.label}
        </span>
        {crop.is_featured && (
          <span className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full bg-yellow-400 text-yellow-900">
            ⭐ Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-1">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider capitalize">
            {crop.category}
          </span>
          {crop.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-gray-600">{crop.rating}</span>
            </div>
          )}
        </div>

        <h3
          className="font-bold text-base mb-2 group-hover:text-teal-700 transition-colors"
          style={{ color: "var(--navy)" }}
        >
          {crop.name}
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1 line-clamp-2">
          {crop.description}
        </p>

        {/* Stock bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>Stock</span>
            <span>{crop.stock_quantity} units</span>
          </div>
          <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min((crop.stock_quantity / 200) * 100, 100)}%`,
                backgroundColor:
                  stock.color === "green"
                    ? "var(--teal)"
                    : stock.color === "yellow"
                    ? "#f59e0b"
                    : "#ef4444",
              }}
            />
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span
              className="text-xl font-bold"
              style={{ color: "var(--teal)" }}
            >
              ₹{crop.price.toFixed(2)}
            </span>
            <span className="text-xs text-gray-400 ml-1">/plant</span>
          </div>
          <Link
            href={`/contact?crop=${encodeURIComponent(crop.name)}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-md"
            style={{ backgroundColor: "var(--navy)" }}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Order
          </Link>
        </div>
      </div>
    </div>
  );
}
