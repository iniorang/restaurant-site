import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import dayjs from "dayjs";

const navLinks = [
    { to: "/", label: "Home", end: true },
    { to: "/aboutus", label: "About Us" },
    { to: "/menu", label: "Menu" },
    { to: "/mealplans", label: "Meal Plans" },
];

const contactLinks = [
    {
        type: "manual",
        label: "WhatsApp",
        value: "+62 813-3300-3734",
        icon: "fi fi-brands-whatsapp",
    },
    {
        type: "manual",
        label: "Email",
        value: ["info", "warunghati.com"].join("\u0040"),
        icon: "fi fi-rr-envelope",
    },
    {
        type: "link",
        label: "Instagram",
        value: "@warunghati",
        href: "https://www.instagram.com/warunghati",
        icon: "fi fi-brands-instagram",
    },
    {
        type: "link",
        label: "Facebook",
        value: "Warung Hati",
        href: "https://www.facebook.com/profile.php?id=100080306831431",
        icon: "fi fi-brands-facebook",
    },
];

export default function Footer() {
    const currentYear = dayjs().year();
    const [copiedLabel, setCopiedLabel] = useState(null);

    const handleCopy = (label, text) => {
        navigator.clipboard.writeText(text);
        setCopiedLabel(label);
        setTimeout(() => setCopiedLabel(null), 2000);
    };

    return (
        <footer className="w-full bg-seed-bg text-seed-heading border-t border-seed-heading/10">
            <div className="w-full px-6 py-6 sm:px-8 sm:py-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-5 flex flex-col items-start">
                        <NavLink
                            to="/"
                            className="inline-block rounded-xl bg-apple-card p-3 transition-transform duration-200 hover:scale-[1.02]"
                        >
                            <img
                                src="/assets/img/logo2.png"
                                className="h-auto w-36 sm:w-40"
                                alt="Warung Hati Logo"
                            />
                        </NavLink>
                        <p className="mt-4 font-serif text-xl sm:text-2xl font-medium leading-snug text-seed-heading">
                            Authentic Indonesia&apos;s Heritage Cuisine with Organic and Natural Ingredients
                        </p>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-seed-body/80">
                            Crafted with indigenous herbs, ancestral spices, and honest ingredients sourced directly from local farmers.
                        </p>
                    </div>
                    <div className="md:col-span-3 md:pl-4">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-seed-body/60">
                            Explore
                        </h3>
                        <nav aria-label="Navigasi footer" className="mt-3">
                            <ul className="flex flex-col gap-2.5">
                                {navLinks.map(({ to, label, end }) => (
                                    <li key={to}>
                                        <NavLink
                                            to={to}
                                            end={end}
                                            className={({ isActive }) =>
                                                `text-sm font-medium transition-colors duration-200 ${
                                                    isActive
                                                        ? "text-white underline underline-offset-4"
                                                        : "text-seed-body/75 hover:text-seed-heading"
                                                }`
                                            }
                                        >
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                    <div className="md:col-span-4">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-seed-body/60">
                            Get in Touch
                        </h3>

                        <ul className="mt-3 flex flex-col gap-3">
                            {contactLinks.map((item) => {
                                const isManual = item.type === "manual";
                                const isCopied = copiedLabel === item.label;

                                const inner = (
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-seed-card text-seed-body transition-colors duration-200 group-hover:bg-apple-red group-hover:text-white">
                                            <i className={`${item.icon} flex items-center justify-center text-sm`} />
                                        </span>
                                        <span className="flex flex-col text-left min-w-0">
                                            <span className="text-[11px] font-semibold uppercase tracking-wider text-seed-body/60">
                                                {isCopied ? "Copied!" : item.label}
                                            </span>
                                            <span className="font-medium text-seed-heading/90 select-all truncate group-hover:text-white">
                                                {item.value}
                                            </span>
                                        </span>
                                    </div>
                                );

                                return (
                                    <li key={item.label}>
                                        {isManual ? (
                                            <button
                                                type="button"
                                                onClick={() => handleCopy(item.label, item.value)}
                                                aria-label={`Salin ${item.label}`}
                                                className="group flex w-full items-center text-sm text-seed-body transition-colors duration-200 hover:text-seed-heading cursor-pointer"
                                            >
                                                {inner}
                                            </button>
                                        ) : (
                                            <a
                                                href={item.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex items-center text-sm text-seed-body transition-colors duration-200 hover:text-seed-heading"
                                            >
                                                {inner}
                                            </a>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div className="mt-6 flex flex-col items-center justify-center gap-2 border-t border-seed-heading/15 pt-4 text-center text-xs text-seed-body/65 sm:flex-row">
                    <p>&copy; {currentYear} Warung Hati. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
