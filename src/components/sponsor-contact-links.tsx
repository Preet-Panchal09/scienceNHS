import { Fragment } from "react";
import type { ClubSponsor } from "@/data/types";

interface SponsorContactLinksProps {
  sponsors: ClubSponsor[];
}

export function SponsorContactLinks({ sponsors }: SponsorContactLinksProps) {
  return sponsors.map((sponsor, index) => (
    <Fragment key={sponsor.email}>
      {index > 0 && (index === sponsors.length - 1 ? " or " : ", ")}
      {sponsor.name} at{" "}
      <a href={`mailto:${sponsor.email}`}>{sponsor.email}</a>
    </Fragment>
  ));
}
