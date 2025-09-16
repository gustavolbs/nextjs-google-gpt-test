import { Ad300 } from "@/components/ads/Ad300";
import Link from "next/link";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <>
      <h1>HOME PAGE</h1>

      <Link href="/live/events/upcoming">events page</Link>
      <h4>AD</h4>
      <Suspense>
        <Ad300 adUnit="Travel/America/Brazil/Recife" />
      </Suspense>
    </>
  );
}
