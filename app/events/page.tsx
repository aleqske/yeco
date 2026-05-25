import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { Events } from "../_components/Events";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "Events at YECO",
  description:
    "Saturday school, mental-health circles, paint days, and our first open day. Come along.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="What's on"
        title={
          <>
            Come spend a Saturday with us.{" "}
            <span className="text-brand-700">Tea&apos;s already on.</span>
          </>
        }
        subtitle="Almost everything we run is open. You don't need to RSVP, you don't need to be a tutor, and you don't need to bring anything except a friendly face."
        facts={[
          { label: "This week", value: "4 events" },
          { label: "Next up", value: "Sat 9am" },
          { label: "Where", value: "Our Nairobi room" },
        ]}
      />
      <Events />
      <RelatedPages current="/events" />
    </>
  );
}
