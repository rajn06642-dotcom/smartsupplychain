import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./Navbar";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const routerState = useRouterState();
  const key = routerState.location.pathname;
  const isHome = key === "/";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#0f0f0f" }}
    >
      <Navbar />

      {/* Page content */}
      <main className="flex-1 pt-[56px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{
              duration: 0.22,
              ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
            }}
            className={isHome ? "w-full" : "min-h-[calc(100vh-56px)]"}
          >
            {isHome ? (
              children
            ) : (
              <div className="max-w-[1400px] mx-auto px-8 sm:px-12 py-10">
                {children}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Minimal footer */}
      <footer
        className="py-5 px-8 sm:px-12"
        style={{ borderTop: "1px solid #333" }}
      >
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.1em",
              color: "#555555",
            }}
          >
            © {new Date().getFullYear()} NEXLOGIX
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "11px",
              letterSpacing: "0.1em",
              color: "#555555",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#888888";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#555555";
            }}
          >
            BUILT WITH CAFFEINE.AI
          </a>
        </div>
      </footer>
    </div>
  );
}
