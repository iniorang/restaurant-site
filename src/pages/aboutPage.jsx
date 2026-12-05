import { HeaderWithoutBG, HeaderWithBG } from "../components/header";
import Card from "../components/card";
import Figure from "../components/figure";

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
        image: "/assets/img/aboutus/CollaborationwithSurabayaSehatCommunityandItsArtisans,Farmers,andProducers2.webp",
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

export default function AboutPage() {
    return (
        <main>
            <HeaderWithBG
                subtitle="Our story"
                title="The Story of Hati"
                backgroundImageUrl="/assets/img/aboutus/SeminaraboutFoodandItsImpact.webp"
                titleId="about-title"
            />
            <section
                className="flex items-center justify-center bg-background px-4 py-24 md:px-0 md:py-32"
                aria-labelledby="story-heading"
                id="story-section"
            >
                <div className="container mx-auto flex w-full items-center justify-center lg:landscape:flex-row flex-col landscape:flex-col">
                    <div className="w-full p-0 md:p-5 md:basis-3/5">
                        <Figure
                            imageUrl="/assets/img/aboutus/HealthyFoodEducationtoYoungsters3.webp"
                            altText="Healthy food education session with youngsters"
                            captionText="Healthy food education session with youngsters"
                            size=""
                        />
                    </div>
                    <div className="flex w-full flex-col justify-center md:basis-2/6">
                        <div className="text-lg leading-relaxed text-justify lg:col-span-7 lg:border-l lg:border-apple-heading/20 lg:pl-5">
                            <p className="mt-6 text-base leading-relaxed text-apple-body sm:text-lg first-letter:float-left first-letter:mr-1 first-letter:mt-1 first-letter:mb-0 first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.75] first-letter:text-apple-red">
                                In Bahasa, “Hati” means heart. It means we pour our hearts into every dish we create, and everything we do. At Warung Hati, we're more than a catering service; we're a journey driven by passion and purpose. Our story began in January 2017, when Farid, a passionate health activist in Surabaya, embarked on a mission to bring health and wellness to the heart of our community.
                                <br />
                                Warung Hati emerged as a response to the growing health challenges faced by Indonesia, particularly the rise of non-communicable diseases. Farid believes that food possesses a profound ability to not only transform individual health and well-being but also to improve environmental sustainability and the welfare of our local farmers and community.
                                <br />
                                Before the birth of Warung Hati, Farid was a co-founder of the Surabaya Sehat, an organization that aims to promote healthy lifestyles in the city. There, he shared his love for wholesome, healthy foods at the monthly Pasar Sehat, a vibrant monthly farmers market dedicated to promoting healthy and eco-friendly products.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-seed-body/50 px-6 py-24 md:px-12" aria-labelledby="commitment-heading">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-seed text-5xl font-extrabold mb-6 leading-tight">Warung Hati’s Impact Commitment</h2>
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {commitments.map((commitment) => (
                            <Card
                                key={commitment.title}
                                title={commitment.title}
                                description={commitment.description}
                                imageUrl={commitment.image}
                                alt={commitment.alt}
                                bodyColor="bg-apple-cream"
                                descriptionClassName=""
                            />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}