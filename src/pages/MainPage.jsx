import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextButton } from "../components/button";
import { HeaderWithoutBG } from "../components/header";
import useLoadJson from "../hook/useLoadJson";
import useParallax from "../hook/useParallax";

const contactItems = [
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

export default function MainPage() {
  const navigate = useNavigate();
  const heroBgRef = useParallax(0.35);
  const [copiedLabel, setCopiedLabel] = useState(null);
  const [activeDishIndex, setActiveDishIndex] = useState(0);

  const handleCopy = (label, text) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  const { data, loading } = useLoadJson();

  const recommendations = useMemo(
    () =>
      data
        .filter((item) => item.featured === true)
        .slice(0, 5)
        .map((item) => ({
          id: item.id,
          title: item.name,
          description: item.desc,
          imageUrl: item.pict,
          alt: item.alt,
          category: item.category,
        })),
    [data]
  );

  const safeActiveIndex =
    activeDishIndex < recommendations.length ? activeDishIndex : 0;
  const activeDish = recommendations[safeActiveIndex];

  return (
    <main className="bg-apple-cream text-apple-body">
      <section
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-seed-bg pt-28"
        id="hero-section"
      >
        <img
          ref={heroBgRef}
          src="/assets/img/Utama/NasiCampurBali2.webp"
          alt="Nasi Campur Bali served at Warung Hati"
          className="pointer-events-none absolute inset-0 h-[125%] w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-seed-bg/75 via-seed-bg/30 to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-12 sm:px-8">
          <div className="animate-settle-plate w-full max-w-md rounded-2xl border border-apple-heading/15 bg-apple-cream p-7 sm:p-9">
            <img
              src="/assets/img/logo2.png"
              className="h-auto w-36 sm:w-44"
              alt="Warung Hati Logo"
            />
            <h1 className="font-display mt-5 text-2xl font-bold tracking-tight leading-[1.2] text-apple-heading sm:text-3xl">
              Authentic Indonesian heritage cuisine, made with organic and natural ingredients.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-apple-body sm:text-base">
              Indigenous herbs, ancestral spices, and honest ingredients sourced directly from local farmers.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5" id="cta">
              <Button name="Explore Menu" onClick={() => navigate("/menu")} />
              <TextButton
                name="Our story"
                onClick={() => navigate("/aboutus")}
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full bg-apple-cream/95 backdrop-blur-sm">
          <div className="flex h-1 w-full" aria-hidden="true">
            <span className="w-1/2 bg-apple-green" />
            <span className="w-1/2 bg-apple-red" />
          </div>
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-apple-heading/80 sm:px-8">
            <span>From the archipelago</span>
            <a
              href="#short-intro"
              className="inline-flex items-center gap-1.5 text-apple-red transition-colors hover:text-apple-red-hover"
            >
              <span>Discover</span>
              <i className="fi fi-rr-arrow-small-down flex items-center text-sm" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
        id="short-intro"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold tracking-tight leading-[1.1] text-apple-heading sm:text-5xl">
              Welcome to your life-changing journey
            </h2>
            <div className="mt-5 flex h-0.5 w-24 overflow-hidden rounded-full" aria-hidden="true">
              <span className="w-1/2 bg-apple-red" />
              <span className="w-1/2 bg-leaf" />
            </div>
            <p className="mt-6 max-w-prose text-base leading-relaxed text-apple-body sm:text-lg">
              Experience the authentic taste of Indonesia&apos;s cultural heritage with Warung Hati&apos;s cuisine. Our menu is crafted with indigenous herbs, spices, and natural ingredients that have been passed down from our ancestors. We believe that this wisdom is the key to achieving the balance between humans and nature, and is also the secret to prime health and longevity.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <TextButton
                name="More about us"
                onClick={() => navigate("/aboutus")}
              />
              <TextButton
                name="View meal plans"
                onClick={() => navigate("/mealplans")}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 sm:gap-4 lg:col-span-7">
            <div className="col-span-12 overflow-hidden rounded-2xl border border-apple-heading/10 sm:col-span-7">
              <img
                src="/assets/img/aboutus/OurPartnerOrganicFarmerFromSidoarjo.webp"
                alt="Our local organic farmer partner from Sidoarjo"
                className="h-64 w-full object-cover sm:h-88"
              />
            </div>
            <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-5 sm:grid-cols-1 sm:gap-4">
              <div className="overflow-hidden rounded-2xl border border-apple-heading/10">
                <img
                  src="/assets/img/Utama/NasiBetutu.webp"
                  alt="Freshly cooked Nasi Betutu"
                  className="h-36 w-full object-cover sm:h-42"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-apple-heading/10">
                <img
                  src="/assets/img/Minuman/EsCendol.webp"
                  alt="Refreshing traditional Es Cendol"
                  className="h-36 w-full object-cover sm:h-42"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-apple-heading/12 bg-apple-card/70 py-20 md:py-24"
        id="our-recommendations"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-apple-heading/15 pb-6">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-apple-heading sm:text-4xl">
                Recommendations
              </h2>
              <p className="mt-2 text-sm text-apple-body sm:text-base">
                Featured heritage dishes from our kitchen today.
              </p>
            </div>
            <TextButton
              name="All Dishes"
              onClick={() => navigate("/menu")}
            />
          </div>

          {loading ? (
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="h-80 animate-pulse rounded-2xl bg-apple-heading/10 lg:col-span-7 sm:h-[420px]" />
              <div className="space-y-4 lg:col-span-5">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-20 animate-pulse rounded-xl bg-apple-heading/10"
                  />
                ))}
              </div>
            </div>
          ) : recommendations.length === 0 ? (
            <p className="py-12 text-center text-apple-body">
              Featured dishes are currently unavailable.{" "}
              <button
                type="button"
                onClick={() => navigate("/menu")}
                className="font-semibold text-apple-red underline underline-offset-4 cursor-pointer"
              >
                Browse full menu
              </button>
            </p>
          ) : (
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
              {activeDish && (
                <article className="overflow-hidden rounded-2xl border border-apple-heading/12 bg-apple-cream lg:col-span-7">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-apple-card">
                    <img
                      src={activeDish.imageUrl}
                      alt={activeDish.alt ?? activeDish.title}
                      className="h-full w-full object-cover transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold text-apple-heading sm:text-3xl">
                        {activeDish.title}
                      </h3>
                      <span className="rounded-full border border-leaf/35 bg-leaf/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-apple-green">
                        Featured
                      </span>
                    </div>
                    <p className="mt-3 max-w-prose text-base leading-relaxed text-apple-body">
                      {activeDish.description}
                    </p>
                    <div className="mt-6 flex items-center gap-4">
                      <Button
                        name="Explore Full Menu"
                        onClick={() => navigate("/menu")}
                      />
                    </div>
                  </div>
                </article>
              )}

              <div
                className="divide-y divide-apple-heading/12 rounded-2xl border border-apple-heading/12 bg-apple-cream lg:col-span-5"
                role="tablist"
                aria-label="Featured dishes menu board"
              >
                {recommendations.map((dish, index) => {
                  const isSelected = index === safeActiveIndex;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveDishIndex(index)}
                      className={`group flex w-full items-center gap-4 p-4 text-left transition-colors cursor-pointer first:rounded-t-2xl last:rounded-b-2xl ${
                        isSelected
                          ? "bg-apple-red/8"
                          : "hover:bg-apple-card/60"
                      }`}
                    >
                      <img
                        src={dish.imageUrl}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h4
                          className={`font-display text-lg font-bold transition-colors ${
                            isSelected
                              ? "text-apple-red"
                              : "text-apple-heading group-hover:text-apple-red"
                          }`}
                        >
                          {dish.title}
                        </h4>
                        <p className="mt-0.5 line-clamp-2 text-sm text-apple-body">
                          {dish.description}
                        </p>
                      </div>
                      <i
                        className={`fi fi-rr-angle-small-right flex items-center text-lg transition-transform ${
                          isSelected
                            ? "translate-x-0.5 text-apple-red"
                            : "text-apple-body/50 group-hover:translate-x-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section
        className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28"
        id="contact-us"
      >
        <HeaderWithoutBG
          title="Get in touch"
          lead="Curious about our food, event collaborations, or have a special request? Drop us a line and stay connected with us."
          align="text-center"
          className="items-center"
        />

        <div className="mt-10 w-full divide-y divide-apple-heading/12 rounded-2xl border border-apple-heading/12 bg-apple-cream">
          {contactItems.map((item) => {
            const isManual = item.type === "manual";
            const isCopied = copiedLabel === item.label;

            const content = (
              <>
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-apple-card text-apple-heading transition-colors duration-200 group-hover:bg-apple-red group-hover:text-white">
                    <i
                      className={`${item.icon} flex items-center justify-center text-lg`}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex min-w-0 flex-col text-left sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="w-24 shrink-0 text-xs font-semibold uppercase tracking-wider text-apple-body/80 transition-colors duration-200 group-hover:text-apple-red">
                      {item.label}
                    </span>
                    <span className="select-all text-base font-bold text-apple-heading tabular-nums transition-colors duration-200 group-hover:text-apple-red sm:text-lg">
                      {item.value}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 pl-3">
                  {isManual ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(item.label, item.value);
                      }}
                      aria-label={`Copy ${item.label}`}
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        isCopied
                          ? "border border-leaf/40 bg-leaf/15 text-apple-green"
                          : "bg-apple-card text-apple-heading hover:bg-apple-red hover:text-white"
                      }`}
                    >
                      <i
                        className={`text-xs ${isCopied ? "fi fi-rr-check" : "fi fi-rr-copy"}`}
                        aria-hidden="true"
                      />
                      <span>{isCopied ? "Copied!" : "Copy"}</span>
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-semibold text-apple-body/70 transition-colors group-hover:text-apple-red">
                      <span className="hidden sm:inline">Visit</span>
                      <i
                        className="fi fi-rr-arrow-up-right text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  )}
                </div>
              </>
            );

            return isManual ? (
              <div
                key={item.label}
                className="group flex items-center justify-between px-4 py-4 transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl hover:bg-apple-card/45 sm:px-6 sm:py-5"
              >
                {content}
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center justify-between px-4 py-4 transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl hover:bg-apple-card/45 sm:px-6 sm:py-5"
              >
                {content}
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
