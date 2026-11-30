import { HeaderWithoutBG, HeaderWithBG } from "../components/header";
import Card from "../components/card";

const commitments = [
  {
    title: "Delicious and Healthy Meals with Balanced Proteins",
    image: "/assets/img/Utama/NasiCampurBali.webp",
    alt: "Balanced Indonesian meal",
    description:
      "We make healthy food delicious by using more plant-based sources and handpicking organic animal-based protein in moderate proportions.",
  },
  {
    title: "From Community To Community",
    image:
      "/assets/img/aboutus/CollaborationwithSurabayaSehatCommunityandItsArtisans,Farmers,andProducers 2.webp",
    alt: "Collaboration with the Surabaya Sehat community",
    description:
      "Collaboration is the secret ingredient in our recipe for success. We empower underprivileged women by creating opportunities, building skills, and supporting brighter futures for their families.",
  },
  {
    title: "Empowering Local Producers",
    image: "/assets/img/aboutus/OurPartnerOrganicFarmerFromSidoarjo.webp",
    alt: "Organic farmer partner from Sidoarjo",
    description:
      "We proudly use indigenous and natural ingredients from nearby farmers and producers across Indonesia, including brown rice from Banyuwangi, vegetables from Mojokerto, and sea salt from Bali.",
  },
  {
    title: "Inclusive Pricing",
    image: "/assets/img/aboutus/HealthyFoodDonationtoOrphanage.webp",
    alt: "Healthy food donation to an orphanage",
    description:
      'Our local ingredients help us offer diverse products at accessible prices. Through our "Buy 1, Give 1" program, customers can share healthy meals with people in need.',
  },
  {
    title: "Environmentally Responsible",
    image: "/assets/img/aboutus/DegradableCupForTakeaway.webp",
    alt: "Eco-friendly takeaway packaging",
    description:
      "Nourishing the body while saving the world is our pledge. We use natural, biodegradable products and encourage customers to bring their own containers.",
  },
  {
    title: "Health and Sustainability Education",
    image: "/assets/img/aboutus/HealthyFoodEducationtoYoungsters1.webp",
    alt: "Health and sustainability education for youngsters",
    description:
      "We nurture the next generation through farmers markets, hands-on cooking classes, and campaigns that promote wholesome local food and sustainable living.",
  },
];

const milestones = [
  { label: "Founded", value: "January 2017" },
  { label: "Origin", value: "Surabaya Sehat" },
  { label: "Roots", value: "Pasar Sehat Farmers Market" },
];

export default function AboutPage() {
  return (
    <main className="bg-apple-cream text-apple-body">
      <HeaderWithBG
        title="The Story of Hati"
        lead="Born in Surabaya in 2017 from a belief that honest Indonesian food nourishes both people and the land."
        backgroundImageUrl="/assets/img/aboutus/SeminaraboutFoodandItsImpact.webp"
        titleId="about-title"
      />

      <section
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
        aria-labelledby="story-heading"
        id="story-section"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border border-apple-heading/12 lg:col-span-7">
            <img
              src="/assets/img/aboutus/HealthyFoodEducationtoYoungsters3.webp"
              alt="Healthy food education session with youngsters"
              className="h-80 w-full object-cover object-left sm:h-[440px]"
            />
          </div>

          <div className="lg:col-span-5">
            <h2
              id="story-heading"
              className="font-display text-3xl font-bold tracking-tight text-apple-heading sm:text-4xl"
            >
              In Bahasa, “Hati” means heart.
            </h2>
            <div className="mt-4 flex h-0.5 w-20 overflow-hidden rounded-full" aria-hidden="true">
              <span className="w-1/2 bg-apple-red" />
              <span className="w-1/2 bg-leaf" />
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-apple-body">
              <p>
                It means we pour our hearts into every dish we create, and everything we do. At Warung Hati, we&apos;re more than a catering service; we&apos;re a journey driven by passion and purpose. Our story began in January 2017, when Farid, a passionate health activist in Surabaya, embarked on a mission to bring health and wellness to the heart of our community.
              </p>
              <p>
                Warung Hati emerged as a response to the growing health challenges faced by Indonesia, particularly the rise of non-communicable diseases. Farid believes that food possesses a profound ability to not only transform individual health and well-being but also to improve environmental sustainability and the welfare of our local farmers and community.
              </p>
              <p>
                Before the birth of Warung Hati, Farid was a co-founder of the Surabaya Sehat, an organization that aims to promote healthy lifestyles in the city. There, he shared his love for wholesome, healthy foods at the monthly Pasar Sehat, a vibrant monthly farmers market dedicated to promoting healthy and eco-friendly products.
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 divide-y divide-apple-heading/12 rounded-2xl border border-apple-heading/12 bg-apple-card/55 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {milestones.map((item) => (
            <div key={item.label} className="px-6 py-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-apple-body/80">
                {item.label}
              </dt>
              <dd className="font-display mt-1 text-xl font-bold text-apple-heading">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        className="border-t border-apple-heading/12 bg-apple-card/70 px-5 py-20 sm:px-8 md:py-24"
        aria-labelledby="commitment-heading"
      >
        <div className="mx-auto max-w-6xl">
          <HeaderWithoutBG
            title="Warung Hati’s Impact Commitment"
            titleId="commitment-heading"
            lead="Six pillars that guide how we source, cook, price, and share Indonesian heritage food."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map((commitment) => (
              <Card
                key={commitment.title}
                title={commitment.title}
                description={commitment.description}
                imageUrl={commitment.image}
                alt={commitment.alt}
                descriptionClassName=""
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
