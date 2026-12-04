import { useState } from "react";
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
    const navigate = useNavigate()
    const heroBgRef = useParallax(0.35)
    const [copiedLabel, setCopiedLabel] = useState(null)

    const handleCopy = (label, text) => {
        navigator.clipboard.writeText(text)
        setCopiedLabel(label)
        setTimeout(() => setCopiedLabel(null), 2000)
    }

    const { data, loading } = useLoadJson()

    const recommendations = data
        .filter(item => item.featured === true)
        .map(item => ({
            id: item.id,
            title: item.name,
            description: item.desc,
            imageUrl: item.pict,
            alt: item.alt
        }))

    return (
        <main>
            <section className="w-full h-screen landscape:max-xl:h-[180svh]  relative overflow-hidden pt-24" id="hero-section">
                <img
                    ref={heroBgRef}
                    src="/assets/img/Utama/NasiCampurBali2.webp"
                    alt="Nasi Campur Bali"
                    className="absolute inset-0 h-[125%] w-full object-cover brightness-50 will-change-transform pointer-events-none"
                />
                <div className="relative z-5 flex container h-full w-full flex-row px-5 items-center justify-start">
                    <div className="flex flex-col justify-center gap-y-3 landscape:max-xl:gap-y-4 landscape:max-xl:w-1/2 landscape:max-xl:p-10 bg-apple-cream/95 border border-apple-heading/15 p-10 sm:w-1/2 lg:w-1/3 h-fit self-center">
                        <img src="/assets/img/logo2.png" className="h-auto w-40 landscape:max-xl:w-40 lg:w-52" alt="Warung Hati Logo" />
                        <h1 className="text-xl lg:text-2xl font-bold tracking-tight leading-snug ">
                            Authentic Indonesia's Heritage Cuisine with Organic and Natural Ingredients
                        </h1>
                        <p className="font-light">Indigenous herbs, ancestral spices, and honest ingredients sourced directly from local farmers.</p>
                        <div className="flex items-center gap-5 landscape:max-xl:gap-5 landscape:max-xl:mt-3" id="cta">
                            <Button name="Explore Menu" onClick={() => navigate('/menu')} />
                            <TextButton
                                name="Our story"
                                onClick={() => navigate("/aboutus")}
                            />
                        </div>
                    </div>
                </div>
            </section>
            <section className="px-5 py-20 sm:px-8 md:py-28" id="short-intro">
                <div className="container mx-auto max-w-6xl border-y-2 border-apple-heading py-10 md:py-14">
                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-0">
                        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:pr-10">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-apple-heading border-b border-apple-heading/25 pb-5">
                                Welcome to Your life-changing journey
                            </h2>
                            <p className="mt-6 text-base leading-relaxed text-apple-body sm:text-lg md:text-justify first-letter:float-left first-letter:mr-1 first-letter:mt-1 first-letter:text-6xl first-letter:font-extrabold first-letter:leading-none first-letter:text-apple-red">
                                Experience the authentic taste of Indonesia&apos;s cultural heritage with Warung Hati&apos;s cuisine. Our menu is crafted with indigenous herbs, spices, and natural ingredients that have been passed down from our ancestors. We believe that this wisdom is the key to achieving the balance between humans and nature, and is also the secret to prime health and longevity.
                            </p>
                            <div className="mt-6 border-t border-apple-heading/15 pt-4">
                                <TextButton
                                    name="More about us"
                                    onClick={() => navigate("/aboutus")}
                                />
                            </div>
                        </div>

                        <div className="space-y-8 lg:col-span-7 lg:border-l lg:border-apple-heading/20 lg:pl-10">
                            <figure>
                                <div className="overflow-hidden border border-apple-heading/20">
                                    <img
                                        src="/assets/img/aboutus/OurPartnerOrganicFarmerFromSidoarjo.webp"
                                        alt="Our local farmer"
                                        className="aspect-16/10 w-full object-cover"
                                    />
                                </div>
                                <figcaption className="mt-2.5 border-b border-apple-heading/15 pb-2 text-xs font-medium uppercase tracking-widest text-apple-body/80">
                                    Our local farmer — Sidoarjo
                                </figcaption>
                            </figure>

                            <figure>
                                <div className="overflow-hidden border border-apple-heading/20">
                                    <img
                                        src="/assets/img/Utama/NasiBetutu.webp"
                                        alt="Freshly cooked meal"
                                        className="aspect-16/10 w-full object-cover"
                                    />
                                </div>
                                <figcaption className="mt-2.5 border-b border-apple-heading/15 pb-2 text-xs font-medium uppercase tracking-widest text-apple-body/80">
                                    Freshly cooked meal — Nasi Betutu
                                </figcaption>
                            </figure>

                            <figure>
                                <div className="overflow-hidden border border-apple-heading/20">
                                    <img
                                        src="/assets/img/Minuman/EsCendol.webp"
                                        alt="Refreshing Es Cendol"
                                        className="aspect-16/10 w-full object-cover"
                                    />
                                </div>
                                <figcaption className="mt-2.5 border-b border-apple-heading/15 pb-2 text-xs font-medium uppercase tracking-widest text-apple-body/80">
                                    Refreshing Es Cendol
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>
            <section className=" border-apple-heading bg-seed-body/50 px-5 py-16 sm:px-8 md:py-24" id="our-recommendations">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-apple-heading/25 pb-5">
                        <h2 className="text-3xl font-extrabold tracking-tight text-apple-heading sm:text-4xl">
                            Dishes for You
                        </h2>
                        <TextButton
                            name="Menu"
                            onClick={() => navigate("/menu")}
                        />
                    </div>

                    {loading ? (
                        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="h-72 animate-pulse bg-apple-cream/70" />
                            ))}
                        </div>
                    ) : recommendations.length === 0 ? (
                        <p className="py-10 text-apple-body">No featured dishes available.</p>
                    ) : (
                        <div className="-mx-4 mt-8 flex snap-x snap-mandatory divide-x divide-apple-heading/20 overflow-x-auto pb-4 lg:-mx-5 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
                            {recommendations.slice(0, 5).map((item) => (
                                <article
                                    key={item.id}
                                    className="w-[78vw] shrink-0 snap-start px-4 sm:w-[46vw] lg:w-auto lg:px-5"
                                >
                                    <div className="overflow-hidden border border-apple-heading/20">
                                        <img
                                            src={item.imageUrl}
                                            alt={item.alt ?? item.title}
                                            className="aspect-4/3 w-full object-cover"
                                        />
                                    </div>
                                    <h3 className="mt-4 text-xl font-extrabold leading-snug text-apple-heading">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-apple-body">
                                        {item.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>
            <section className="flex items-center justify-center px-4 py-20 md:py-28" id="contact-us">
                <div className="container mx-auto flex flex-col items-center text-center max-w-2xl">
                    <h2 className="text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-apple-heading border-apple-heading/25 pb-5">
                        Get in Touch
                    </h2>
                    <p className="text-lg md:text-center text-start mb-10 max-w-xl text-apple-body">
                        Curious about our food, event collaborations, or have a special request?
                        Drop us a line and stay connected with us!
                    </p>
                    <div className="w-full divide-y divide-stone-200/80 border-y border-stone-200/80">
                        {contactItems.map((item) => {
                            const isManual = item.type === "manual";
                            const isCopied = copiedLabel === item.label;

                            const content = (
                                <>
                                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-apple-card text-apple-body/80 group-hover:bg-apple-red group-hover:text-white transition-colors duration-200">
                                            <i className={`${item.icon} text-lg flex items-center justify-center`}></i>
                                        </span>
                                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4 min-w-0 text-left">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 sm:w-24 shrink-0 group-hover:text-apple-red transition-colors duration-200">
                                                {item.label}
                                            </span>
                                            <span className="text-base sm:text-lg font-bold text-apple-heading select-all group-hover:text-apple-red transition-colors duration-200">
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
                                                aria-label={`Salin ${item.label}`}
                                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${isCopied
                                                    ? "bg-leaf/15 text-leaf border border-leaf/30"
                                                    : "bg-apple-card text-apple-body hover:bg-apple-red hover:text-white"
                                                    }`}
                                            >
                                                <i className={`text-xs ${isCopied ? "fi fi-rr-check" : "fi fi-rr-copy"}`}></i>
                                                <span>{isCopied ? "Copied!" : "Copy"}</span>
                                            </button>
                                        ) : (
                                            <span className="flex items-center gap-1 text-xs font-medium text-neutral-400 group-hover:text-apple-red transition-colors">
                                                <span className="hidden sm:inline">Visit</span>
                                                <i className="fi fi-rr-arrow-up-right text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"></i>
                                            </span>
                                        )}
                                    </div>
                                </>
                            );

                            return isManual ? (
                                <div
                                    key={item.label}
                                    className="group flex items-center justify-between py-4 sm:py-5 px-3 sm:px-4 transition-all duration-200 hover:bg-apple-card/40"
                                >
                                    {content}
                                </div>
                            ) : (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between py-4 sm:py-5 px-3 sm:px-4 transition-all duration-200 hover:bg-apple-card/40 cursor-pointer"
                                >
                                    {content}
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>
        </main>
    )
}