"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/crops", label: "Our Crops" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300",
        isScrolled ? "shadow-md border-b border-gray-200" : "border-b border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="Karmayog Nursery Logo"
              width={52}
              height={52}
              className="object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span
                className="text-lg font-bold tracking-tight"
                style={{ color: "#1F3A5F" }}
              >
                Karmayog Nursery
              </span>
              <span className="text-xs text-gray-500 font-medium tracking-wider">
                कर्मयोग नर्सरी
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                )}
                style={
                  pathname === link.href
                    ? { backgroundColor: "#1F3A5F" }
                    : {}
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/admin"
              className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors"
            >
              Admin
            </Link>
            <Link
              href="/crops"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-md"
              style={{ backgroundColor: "#0D9488" }}
            >
              <ShoppingCart className="w-4 h-4" />
              Order Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100",
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                pathname === link.href
                  ? "text-white"
                  : "text-gray-600 hover:bg-gray-100"
              )}
              style={
                pathname === link.href
                  ? { backgroundColor: "#1F3A5F" }
                  : {}
              }
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <Link
              href="/admin"
              className="px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
            >
              Admin Dashboard
            </Link>
            <Link
              href="/crops"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-white"
              style={{ backgroundColor: "#0D9488" }}
            >
              <ShoppingCart className="w-4 h-4" />
              Order Seedlings
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}