import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { Story } from "../_components/Story";
import { StoriesBrowser } from "../_components/StoriesBrowser";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "Stories from YECO",
  description:
    "Brenda. The first chalkboard. Joy's Wednesday circle. Stories from our first two years in Nairobi.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="From the field"
        title={
          <>
            People,{" "}
            <span className="text-brand-700">not statistics.</span>
          </>
        }
        subtitle="A few of the stories we keep coming back to. They aren't the most polished, but they're the most true."
        facts={[
          { label: "Featured", value: "Brenda M." },
          { label: "Stories logged", value: "18" },
          { label: "From", value: "Nairobi" },
        ]}
      />
      <Story />
      <StoriesBrowser />
      <RelatedPages current="/stories" />
    </>
  );
}
