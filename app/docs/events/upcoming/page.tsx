import { DefineAdSlot } from "@/lib/google-publisher-tag";
import Link from "next/link";

export default function EventsPage() {
  return (
    <>
      <h1>EVENTS PAGE</h1>

      <Link href="/docs">home page</Link>
      <h4>AD</h4>
      <DefineAdSlot
        adUnit="/6355419/Travel/Europe/France/Paris"
        size={[300, 250]}
        id="banner-ad"
      />
    </>
  );
}
