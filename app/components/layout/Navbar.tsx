"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/certifications-awards", label: "Certifications" },
    { href: "/resume", label: "Resume" },
    { href: "/blog", label: "Blog" },
    { href: "/resources", label: "Resources" },
    { href: "/faq", label: "FAQ" },
    { href: "/careers", label: "Opportunities" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">

      <div className="container-enterprise">

        <div className="flex items-center justify-between h-16 lg:h-20">

  {/* MOBILE LOGO + MENU */}

  <div className="flex items-center gap-4 lg:hidden">

    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="text-white"
      aria-label="Toggle Menu"
    >
      {menuOpen ? (
        <X size={30} />
      ) : (
        <Menu size={30} />
      )}
    </button>

    <Link
      href="/"
      className="text-xl font-bold tracking-tight text-white"
    >
      KHL Portfolio
    </Link>

  </div>

  {/* DESKTOP LOGO */}

  <Link
    href="/"
    className="hidden lg:block text-xl md:text-2xl font-bold tracking-tight text-white"
  >
    KHL Portfolio
  </Link>

  {/* DESKTOP NAVIGATION */}

  <nav className="hidden lg:flex items-center gap-7 text-base font-medium">

    {navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className={`relative transition duration-300 ${
          pathname === link.href
            ? "text-blue-500"
            : "text-gray-300 hover:text-blue-500"
        }`}
      >
        {link.label}

        {pathname === link.href && (
          <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-blue-500 rounded-full" />
        )}
      </Link>
    ))}

  </nav>

  {/* DESKTOP CTA */}

  <a
    href="https://wa.me/254759606629"
    target="_blank"
    rel="noopener noreferrer"
    className="hidden lg:inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white font-semibold transition duration-300"
  >
    Let's Talk
  </a>

</div>

        {/* MOBILE MENU */}

        {menuOpen && (

          <div className="lg:hidden border-t border-white/10 py-6">

            <div className="flex flex-col gap-5">

              {navLinks.map((link) => (

                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-medium transition ${
                    pathname === link.href
                      ? "text-blue-500"
                      : "text-white"
                  }`}
                >
                  {link.label}
                </Link>

              ))}

              {/* MOBILE ACTIONS */}

              <div className="flex flex-col gap-3 pt-3">

                <a
                  href="https://wa.me/254759606629"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-center py-3 rounded-xl font-semibold"
                >
                  WhatsApp
                </a>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=karlheinzlouis6@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/15 text-center py-3 rounded-xl text-white"
                >
                  Email Me
                </a>

              </div>

            </div>

          </div>

        )}

      </div>

    </header>
  );
}