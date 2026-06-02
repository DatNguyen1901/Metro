import { Amenities } from "@/components/sections/Amenities";
import { ContactFormSection } from "@/components/sections/ContactForm";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Location } from "@/components/sections/Location";
import { MasterPlan } from "@/components/sections/MasterPlan";
import { ProjectOverview } from "@/components/sections/ProjectOverview";
import { SalesPolicy } from "@/components/sections/SalesPolicy";
import { UnitTypes } from "@/components/sections/UnitTypes";
import { landingPageContent } from "@/content/landing-page";

export default function HomePage() {
  return (
    <main>
      <HeroBanner content={landingPageContent.hero} ctas={landingPageContent.ctas} />
      <ProjectOverview content={landingPageContent.overview} />
      <UnitTypes content={landingPageContent.unitTypes} cta={landingPageContent.ctas.primary} />
      <Location content={landingPageContent.location} cta={landingPageContent.ctas.location} />
      <Amenities content={landingPageContent.amenities} />
      <MasterPlan content={landingPageContent.masterPlan} cta={landingPageContent.ctas.floorPlan} />
      <SalesPolicy content={landingPageContent.salesPolicy} cta={landingPageContent.ctas.policy} />
      <ContactFormSection content={landingPageContent.contact} />
    </main>
  );
}
