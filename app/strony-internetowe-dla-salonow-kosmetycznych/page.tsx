import { StronaUslugi, uslugaMetadata } from "@/components/StronaUslugi";

const SLUG = "strony-internetowe-dla-salonow-kosmetycznych";
export const metadata = uslugaMetadata(SLUG);

export default function Page() {
  return <StronaUslugi slug={SLUG} />;
}
