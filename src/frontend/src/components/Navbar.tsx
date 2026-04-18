import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "DASHBOARD", href: "/dashboard" },
  { label: "ANALYTICS", href: "/analytics" },
  { label: "ALERTS", href: "/alerts" },
  { label: "ROUTES", href: "/routes" },
  { label: "PROFILE", href: "/profile" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath.startsWith(href);
  };

  return (
    <header
      data-ocid="navbar"
      className="fixed top-0 left-0 right-0 z-50"
      style={{ background: "#0f0f0f", borderBottom: "1px solid #333" }}
    >
      <div className="max-w-[1400px] mx-auto px-8 sm:px-12">
        <div className="flex items-center justify-between h-[56px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3"
            data-ocid="navbar.logo_link"
          >
            {/* TI-style bracket logo mark */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="0.5"
                y="0.5"
                width="19"
                height="19"
                stroke="#e8e8e8"
                strokeWidth="1"
                fill="none"
              />
              <rect x="4" y="4" width="5" height="5" fill="#e8e8e8" />
              <rect x="11" y="11" width="5" height="5" fill="#e8e8e8" />
            </svg>
            <span
              className="font-display font-bold tracking-widest text-[13px]"
              style={{ color: "#ffffff" }}
            >
              NEXLOGIX
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center" data-ocid="navbar.nav">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  data-ocid={`navbar.nav_link.${item.label.toLowerCase()}`}
                  className="relative px-5 py-4 flex flex-col items-center group transition-colors duration-150"
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    color: active ? "#ffffff" : "#888888",
                  }}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1px]"
                      style={{ background: "#ffffff" }}
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side: status + hamburger */}
          <div className="flex items-center gap-4">
            {/* Minimal live indicator */}
            <div className="hidden sm:flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#e8e8e8" }}
              />
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.14em",
                  color: "#888888",
                }}
              >
                LIVE
              </span>
            </div>

            <button
              type="button"
              data-ocid="navbar.mobile_menu_toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-1.5 transition-colors duration-150"
              style={{ color: "#888888" }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.18,
              ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
            }}
            className="md:hidden overflow-hidden"
            style={{ background: "#0f0f0f", borderTop: "1px solid #333" }}
            data-ocid="navbar.mobile_menu"
          >
            <nav className="px-8 py-4 flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    data-ocid={`navbar.mobile_link.${item.label.toLowerCase()}`}
                    className="py-3 transition-colors duration-150"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.12em",
                      color: active ? "#ffffff" : "#888888",
                      borderBottom: "1px solid #1e1e1e",
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
