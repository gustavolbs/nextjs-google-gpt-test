import { DefineAdSlot } from "@/lib/google-publisher-tag";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <h1>HOME PAGE</h1>

      <Link href="/docs/events/upcoming">events page</Link>
      <h4>AD</h4>
      <DefineAdSlot
        adUnit="/6355419/Travel/America/Brazil/Recife"
        size={[300, 250]}
        id="banner-ad"
      />
    </>
  );
}
