import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { Impact } from "../_components/Impact";
import { Testimonials } from "../_components/Testimonials";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "Impact at YECO",
  description:
    "Small numbers, real people. What we've actually built in our first two years in Nairobi.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title={
          <>
            Small numbers.{" "}
            <span className="text-brand-700">Real people.</span>
          </>
        }
        subtitle="We're less than two years old. We won't show you inflated stats. Here's the actual count: kids in our circles, volunteer hours, and the things that don't fit on a dashboard."
        facts={[
          { label: "Young people", value: "80+" },
          { label: "Volunteers", value: "18" },
          { label: "Programme pillars", value: "Six" },
        ]}
      />
      <Impact />
      <Testimonials />
      <RelatedPages current="/impact" />
    </>
  );
}
