import AboutSection from "@/component/AboutSection";
import HeroBanner from "@/component/HeroBanner";
import ServicesOverview from "@/component/ServicesOverview";
import TestimonialsSection from "@/component/TestimonialsSection";

import services from "@/data/services.json";

// ✅ Metadata for Home Page
export const metadata = {
  title: "Care.xyz - Trusted Baby & Elderly Care Services",
  description:
    "Care.xyz offers reliable babysitting, elderly, and sick care services. Safe, trusted, and easy to book caregiving at your fingertips.",
  keywords: "baby care, elderly care, caregiving, babysitting, care services, Care.xyz",
  authors: [{ name: "Care.xyz Team" }],
  openGraph: {
    title: "Care.xyz - Trusted Baby & Elderly Care Services",
    description:
      "Care.xyz offers reliable babysitting, elderly, and sick care services. Safe, trusted, and easy to book caregiving at your fingertips.",
    url: "https://care.xyz",
    siteName: "Care.xyz",
    images: [
      {
        url: "https://images.pexels.com/photos/7551633/pexels-photo-7551633.jpeg", // ekhane ekta hero/banner image path diye dao
        width: 1200,
        height: 630,
        alt: "Care.xyz Home Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <AboutSection />
      <ServicesOverview services={services} />
      <TestimonialsSection />
    </>
  );
}
