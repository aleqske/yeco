import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { Mission } from "../_components/Mission";
import { VisionMission } from "../_components/VisionMission";
import { Testimonials } from "../_components/Testimonials";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "About YECO",
  description:
    "Youth Empowerment in Community Organisation: a Nairobi-based PBO. Our origin, vision, mission, and the six values we live by.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About YECO"
        title={
          <>
            Youth Empowerment in Community Organisation.{" "}
            <span className="text-brand-700">Our story so far.</span>
          </>
        }
        subtitle="We're a Nairobi-based Public Benefit Organisation. We started informally as a single Saturday tutoring group, formalised in 2026, and now run programmes in one rented room across education, mental wellness, environment, equity, and inclusion."
        facts={[
          { label: "Full name", value: "YECO" },
          { label: "Legal form", value: "PBO · Kenya" },
          { label: "Based in", value: "Nairobi" },
        ]}
      />
      <Mission />
      <VisionMission />
      <Testimonials />
      <RelatedPages current="/about" />
    </>
  );
}
