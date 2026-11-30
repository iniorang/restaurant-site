import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/aboutus", label: "About Us" },
  { to: "/menu", label: "Menu" },
  { to: "/mealplans", label: "Meal Plans" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto mx-auto flex max-w-5xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-apple-heading/15 bg-apple-cream/95 shadow-[0_14px_36px_rgba(36,20,14,0.12)] backdrop-blur-md"
            : "border-apple-heading/10 bg-apple-cream/88 shadow-[0_10px_28px_rgba(36,20,14,0.09)] backdrop-blur-md"
        }`}
      >
        <NavLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3 shrink-0"
        >
          <img
            src="/assets/img/logo2.png"
            alt="Warung Hati"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-xl px-4 py-2 text-sm font-semibold tracking-tight transition-colors ${
                  isActive
                    ? "bg-apple-red/10 text-apple-red"
                    : "text-apple-heading/80 hover:bg-apple-card/70 hover:text-apple-heading"
                }`
              }
            >
              {({ isActive }) => (
                <span className="flex items-center gap-2">
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-apple-red"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/menu"
            className="inline-flex items-center gap-2 rounded-xl bg-apple-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-apple-red-hover"
          >
            <span>Explore Menu</span>
            <i className="fi fi-rr-arrow-small-right flex items-center text-base" aria-hidden="true" />
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-apple-heading/12 bg-apple-card/60 text-apple-heading transition-colors hover:bg-apple-card lg:hidden cursor-pointer"
        >
          <i
            className={`fi ${isOpen ? "fi-rr-cross-small" : "fi-rr-menu-burger"} flex items-center text-lg`}
            aria-hidden="true"
          />
        </button>
      </nav>

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`pointer-events-auto mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-apple-heading/15 bg-apple-cream/98 shadow-[0_18px_44px_rgba(36,20,14,0.16)] backdrop-blur-md transition-all duration-300 lg:hidden ${
          isOpen
            ? "max-h-96 opacity-100 translate-y-0"
            : "pointer-events-none max-h-0 opacity-0 -translate-y-2 border-transparent"
        }`}
      >
        <div className="flex flex-col divide-y divide-apple-heading/10 px-4 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between py-3.5 text-base font-semibold transition-colors ${
                  isActive ? "text-apple-red" : "text-apple-heading hover:text-apple-red"
                }`
              }
            >
              <span>{item.label}</span>
              <i className="fi fi-rr-angle-small-right flex items-center text-base opacity-60" aria-hidden="true" />
            </NavLink>
          ))}
        </div>
      </aside>
    </header>
  );
}
