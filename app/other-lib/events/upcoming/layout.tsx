// "use client";
// import { GPTProvider } from "goopubtag-gustavolbs";
// import dynamic from "next/dynamic";
import { PropsWithChildren, Suspense } from "react";
// const AdAdhesion = dynamic(
//   async () =>
//     await import("~/components/ads/AdAdhesion").then(
//       ({ AdAdhesion }) => AdAdhesion
//     )
// );

export default function EventsPageLayout({ children }: PropsWithChildren) {
  return (
    <>
      {/* <GPTProvider
        debug
        fallback="collapse"
        lazyLoad={LAZY_LOAD}
        networkId={6355419}
        singleRequest
      > */}
      {children}
      {/* <Suspense>
            <AdAdhesion />
          </Suspense> */}
      {/* </GPTProvider> */}
    </>
  );
}
const LAZY_LOAD = {
  fetchMarginPercent: 500,
  mobileScaling: 2.0,
  renderMarginPercent: 200,
};
