import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { VolunteerWays } from "../_components/VolunteerWays";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "Volunteer with YECO",
  description:
    "Saturday tutoring, mental-health circles, paint days, or a remote skill. Four ways to help.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title={
          <>
            Two hours a month.{" "}
            <span className="text-brand-700">Honestly enough.</span>
          </>
        }
        subtitle="We don't need superheroes. We need warm, consistent grown-ups who show up. If you can spare a Saturday, or a skill from wherever you live, we'll find a place for you."
        facts={[
          { label: "Min. commitment", value: "2 hrs / mo" },
          { label: "Ways to help", value: "Four" },
          { label: "Remote ok", value: "Yes" },
        ]}
      />
      <VolunteerWays />
      <RelatedPages current="/volunteer" />
    </>
  );
}
