// "use client";
import { Ad300 } from "@/components/ads/Ad300";
import Link from "next/link";
// import { Suspense } from "react";

export default function EventsPage() {
  return (
    <>
      <h1>EVENTS PAGE</h1>

      <Link href="/other-lib">home page</Link>
      <h4>AD</h4>
      <Ad300 adUnit="/6355419/Travel/Europe/France/Paris" />
    </>
  );
}
