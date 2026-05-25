import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { Programs } from "../_components/Programs";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "Programs at YECO",
  description:
    "Saturday school, volunteer hours, and peer-led mental-health circles out of our Nairobi room. Three things, done together, every week.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            Three programs.{" "}
            <span className="text-brand-700">All running every week.</span>
          </>
        }
        subtitle="We don't try to do everything. We try to do three things well: education, volunteering, and mental health. We keep them open for any young person in Nairobi who wants in."
        facts={[
          { label: "Programs", value: "Three" },
          { label: "Frequency", value: "Weekly" },
          { label: "Cost to join", value: "Free" },
        ]}
      />
      <Programs />
      <RelatedPages current="/programs" />
    </>
  );
}
