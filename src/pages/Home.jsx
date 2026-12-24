import HeroHolo from "../components/sections/HeroHolo";
import FeatureStrip from "../components/sections/FeatureStrip";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import AboutPreview from "../components/sections/AboutPreview";
import CoreValues from "../components/sections/CoreValues";
import SupportBanner from "../components/sections/SupportBanner";
import ContactCTA from "../components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroHolo />
      <FeatureStrip />
      <FeaturedProducts />
      <AboutPreview />
      <CoreValues />
      <SupportBanner />
      <ContactCTA />
    </>
  );
}
