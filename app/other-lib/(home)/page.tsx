import { Ad300 } from "@/components/ads/NewAdLib";
import Link from "next/link";
// import { Suspense } from "react";

export default function HomePage() {
  return (
    <>
      <h1>HOME PAGE</h1>

      <Link href="/other-lib/events/upcoming">events page</Link>
      <h4>AD</h4>
      {/* <Suspense> */}
      <Ad300 adUnit="/6355419/Travel/America/Brazil/Recife" />
      {/* </Suspense> */}
    </>
  );
}
