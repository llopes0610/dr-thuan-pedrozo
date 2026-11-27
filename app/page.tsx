import Hero from "@/components/sections/Hero";
import Urgent from "@/components/sections/Urgent";
import CriminalServices from "@/components/sections/CriminalServices";
import Process from "@/components/sections/Process";
import AboutPreview from "@/components/sections/AboutPreview";
import OtherAreas from "@/components/sections/OtherAreas";
import Differentials from "@/components/sections/Differentials";
import Regions from "@/components/sections/Regions";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { homeFaqs } from "@/lib/areas";

export default function Home() {
  return (
    <>
      <Hero />
      <Urgent />
      <CriminalServices />
      <Process />
      <AboutPreview />
      <OtherAreas />
      <Differentials />
      <Regions />
      <Faq faqs={homeFaqs} />
      <FinalCta />
    </>
  );
}
