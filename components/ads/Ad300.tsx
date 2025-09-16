"use client";
import { destroySlots, GPTSlot, refresh } from "goopubtag-gustavolbs";
import { useEffect, type FC } from "react";

type AdProps = {
  adUnit?: string;
};
export const Ad300: FC<AdProps> = ({ adUnit }) => {
  return (
    <div className="flex items-center flex-col gap-1.5 justify-center text-center w-[300px]">
      <Ad300Desktop adUnit={adUnit} />
      <div className="text-fg-subtler text-xs uppercase">Advertisement</div>
    </div>
  );
};

const Ad300Desktop: FC<AdProps> = ({ adUnit }) => {
  useEffect(() => {
    return () => {
      destroySlots(["banner-ad"]);
    };
  }, []);
  return (
    <div className="hidden md:block h-[250px] w-[300px] bg-gray-400">
      <GPTSlot
        adUnit={adUnit}
        sizes={[300, 250]}
        sizeMapping={[
          {
            viewport: [768, 50],
            sizes: [300, 250],
          },
          { viewport: [0, 0], sizes: [] },
        ]}
        // slotId="502"
        slotId="banner-ad"
      />
    </div>
  );
};

const Ad300Mobile: FC<AdProps> = ({ adUnit }) => {
  useEffect(() => {
    destroySlots(["sidebar-ad"]);
    refresh(["sidebar-ad"]);
    return () => {
      destroySlots(["sidebar-ad"]);
      refresh(["sidebar-ad"]);
    };
  }, []);
  return (
    <div className="md:hidden h-[250px] w-[300px] bg-gray-400">
      <GPTSlot
        adUnit={adUnit}
        sizes={[300, 250]}
        sizeMapping={[
          { viewport: [768, 50], sizes: [] },
          { viewport: [0, 0], sizes: [300, 250] },
        ]}
        // slotId="522"
        slotId="sidebar-ad"
      />
    </div>
  );
};
