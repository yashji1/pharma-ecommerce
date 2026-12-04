import Hero from "../components/sections/Hero";
import FeatureStrip from "../components/sections/FeatureStrip";
import AboutPreview from "../components/sections/AboutPreview";
import CoreValues from "../components/sections/CoreValues";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import SupportBanner from "../components/sections/SupportBanner";
import ContactCTA from "../components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <AboutPreview />
      <CoreValues />
      <FeaturedProducts />
      <SupportBanner />
      <ContactCTA />
    </>
  );
}
