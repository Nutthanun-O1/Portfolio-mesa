
import Link from "next/link";
import ThemeController from "./ThemeController";
import { Menu } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="sticky top-0 z-50 w-full border-b border-base-content/10 bg-base-100/80 backdrop-blur-md transition-all duration-300">
      <div className="navbar mx-auto max-w-6xl px-4 sm:px-6">
        <div className="navbar-start">
          {/* Mobile Dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52 border border-base-content/10"
            >
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="font-medium">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Brand Logo */}
          <Link href="#" className="btn btn-ghost text-xl font-bold tracking-tight text-primary font-display">
            Sutisa.D
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="font-medium hover:text-primary rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Navbar End (Theme Controller + Call To Action) */}
        <div className="navbar-end gap-2">
          <ThemeController />
          <Link href="#contact" className="btn btn-primary btn-sm md:btn-md rounded-lg shadow-md hover:shadow-lg transition-all">
            Hire Me
          </Link>
        </div>
      </div>
    </div>
  );
}
