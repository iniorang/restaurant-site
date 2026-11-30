import { NavLink } from "react-router-dom";
import dayjs from "dayjs";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/aboutus", label: "Our Story" },
  { to: "/menu", label: "Menu" },
  { to: "/mealplans", label: "Meal Plans" },
];

export default function Footer() {
  const currentYear = dayjs().year();
  const email = ["info", "warunghati.com"].join("\u0040");

  return (
    <footer className="w-full bg-seed-bg text-seed-heading">
      <div className="flex h-1 w-full" aria-hidden="true">
        <span className="w-1/2 bg-apple-red" />
        <span className="w-1/2 bg-leaf" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <div className="grid gap-10 border-b border-seed-heading/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <NavLink to="/" className="inline-block">
              <img
                src="/assets/img/logo2.png"
                alt="Warung Hati"
                className="h-14 w-auto rounded-xl bg-apple-cream px-3 py-1.5 object-contain"
              />
            </NavLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-seed-body">
              Authentic Indonesian heritage cuisine crafted with organic and natural ingredients from local farmers and producers.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-seed-heading">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="text-seed-body transition-colors hover:text-white underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold text-seed-heading">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-seed-body">
              <li className="flex items-center gap-2.5">
                <i className="fi fi-brands-whatsapp flex items-center text-leaf" aria-hidden="true" />
                <span className="tabular-nums">+62 813-3300-3734</span>
              </li>
              <li className="flex items-center gap-2.5">
                <i className="fi fi-rr-envelope flex items-center text-turmeric" aria-hidden="true" />
                <span>{email}</span>
              </li>
              <li className="pt-2 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/warunghati"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Warung Hati on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-seed-heading/20 text-seed-heading transition-colors hover:border-apple-red hover:bg-apple-red hover:text-white"
                >
                  <i className="fi fi-brands-instagram flex items-center text-sm" aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100080306831431"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Warung Hati on Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-seed-heading/20 text-seed-heading transition-colors hover:border-apple-red hover:bg-apple-red hover:text-white"
                >
                  <i className="fi fi-brands-facebook flex items-center text-sm" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-seed-body/80 sm:flex-row">
          <p>&copy; {currentYear} Warung Hati. All rights reserved.</p>
          <p>Modern yet traditional Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
