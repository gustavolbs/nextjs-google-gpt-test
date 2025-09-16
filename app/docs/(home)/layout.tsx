import { InitializeGPT } from "@/lib/google-publisher-tag";
import { PropsWithChildren } from "react";

export default function HomePageLayout({ children }: PropsWithChildren) {
  return (
    <>
      <InitializeGPT limitedAds={false} />
      {children}
    </>
  );
}
