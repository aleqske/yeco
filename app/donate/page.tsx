import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { CallToAction } from "../_components/CallToAction";
import { RelatedPages } from "../_components/RelatedPages";

export const metadata: Metadata = {
  title: "Donate to YECO",
  description:
    "Help us keep the doors open in Nairobi. $10 for a session's supplies, $25 for a week of circles. Monthly preferred.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title={
          <>
            Help us keep{" "}
            <span className="text-brand-700">the doors open.</span>
          </>
        }
        subtitle="We'd rather have ten people give monthly than one big cheque we can't plan around. Every shilling lives in a public ledger our community can read."
        facts={[
          { label: "Session supplies", value: "$10" },
          { label: "A week of circles", value: "$25" },
          { label: "A month of rent", value: "$60" },
        ]}
      />
      <CallToAction />
      <RelatedPages current="/donate" />
    </>
  );
}
