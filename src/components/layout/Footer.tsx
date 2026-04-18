import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const footerLinks = {
  products: [
    { label: "Vegetable Seedlings", href: "/crops?category=vegetables" },
    { label: "Herb Plants", href: "/crops?category=herbs" },
    { label: "Fruit Plants", href: "/crops?category=fruits" },
    { label: "Seasonal Specials", href: "/crops" },
  ],
  company: [
    { label: "About Us", href: "/" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Contact Us", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/karmayog_nursery", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1F3A5F" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.png"
                alt="Karmayog Nursery"
                width={56}
                height={56}
                className="object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold text-white">Karmayog Nursery</span>
                <span className="text-xs font-medium tracking-wider" style={{ color: "#93C5FD" }}>
                  कर्मयोग नर्सरी
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "#BFDBFE" }}>
              Premium crop seedlings grown with care. We supply healthy, vigorous
              plants to farmers and gardeners across Maharashtra.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              <a
                href="tel:+918055107020"
                className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                style={{ color: "#BFDBFE" }}
              >
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#14B8A8" }} />
                +91 80551 07020
              </a>
              <a
                href="tel:+917517211851"
                className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                style={{ color: "#BFDBFE" }}
              >
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#14B8A8" }} />
                +91 75172 11851
              </a>
              <a
                href="mailto:karmayognursery@gmail.com"
                className="flex items-center gap-3 text-sm hover:text-white transition-colors"
                style={{ color: "#BFDBFE" }}
              >
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "#14B8A8" }} />
                karmayognursery@gmail.com
              </a>
              <a
                href="https://maps.app.goo.gl/tz2aV5rb4RD1ibq48"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-sm hover:text-white transition-colors"
                style={{ color: "#BFDBFE" }}
              >
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#14B8A8" }} />
                Nashik, Maharashtra
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                >
                  <Icon className="w-4 h-4" style={{ color: "#BFDBFE" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "#BFDBFE" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "#BFDBFE" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: "#93C5FD" }}>
            © {new Date().getFullYear()} Karmayog Nursery. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "#93C5FD" }}>
            Made with 🌱 in Nashik, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}