import { InitializeGPT } from "@/lib/google-publisher-tag";
import { PropsWithChildren } from "react";

export default function EventsPageLayout({ children }: PropsWithChildren) {
  return (
    <>
      <InitializeGPT limitedAds={false} />
      {children}
    </>
  );
}
