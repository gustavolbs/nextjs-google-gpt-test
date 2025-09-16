"use client";
import { usePathname } from "next/navigation";
/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";

// Official GPT sources.
const GPT_STANDARD_URL = "https://securepubads.g.doubleclick.net/tag/js/gpt.js";
const GPT_LIMITED_ADS_URL =
  "https://pagead2.googlesyndication.com/tag/js/gpt.js";

// Keep track of defined ad slots.
let adSlots = {};
let adSlotCount = 0;

if (typeof window !== "undefined") {
  // Ensure we can interact with the GPT command array.
  window.googletag = window.googletag || { cmd: [] };

  // Prepare GPT to display ads.
  googletag.cmd.push(() => {
    // Disable initial load, to precisely control when ads are requested.
    googletag.pubads().disableInitialLoad();

    // Enable SRA and services.
    googletag.pubads().enableSingleRequest();
    googletag.enableServices();
  });
}

export function InitializeGPT({ limitedAds }) {
  // Reset tracking variables.
  adSlots = {};
  adSlotCount = 0;

  return (
    <script src={limitedAds ? GPT_LIMITED_ADS_URL : GPT_STANDARD_URL} async />
  );
}

export function DefineAdSlot({ adUnit, size, targeting = [], id }) {
  const slotId = id ?? `slot-${adSlotCount++}`;
  const pathname = usePathname();

  useEffect(() => {
    // Register the slot with GPT when the component is loaded.
    googletag.cmd.push(() => {
      const slot = googletag.defineSlot(adUnit, size, slotId);
      if (slot) {
        // Add targeting, if specified.
        targeting.map(([key, value]) => {
          slot.setTargeting(key, value);
        });

        slot.addService(googletag.pubads());

        googletag.display(slot);
        adSlots[slotId] = slot;
      }
    });

    // Clean up the slot when the component is unloaded.
    return () => {
      googletag.cmd.push(() => {
        if (adSlots[slotId]) {
          googletag.destroySlots([adSlots[slotId]]);
          delete adSlots[slotId];
        }
      });
    };
  }, []);

  useEffect(() => {
    return () => {
      googletag.cmd.push(() => {
        if (adSlots[slotId]) {
          googletag.destroySlots([adSlots[slotId]]);
          delete adSlots[slotId];
        }
      });
    };
  }, [pathname]);

  // Create the ad slot container.
  return <div style={getMinimumSlotSize(size)} id={slotId}></div>;
}

export function DefineOutOfPageAdSlot({ adUnit, format, targeting = [], id }) {
  const slotId = id ?? `slot-${adSlotCount++}`;

  useEffect(() => {
    // Register the slot with GPT when the component is loaded.
    googletag.cmd.push(() => {
      const slot = googletag.defineOutOfPageSlot(
        adUnit,
        googletag.enums.OutOfPageFormat[format]
      );
      if (slot) {
        // Add targeting, if specified.
        targeting.map(([key, value]) => {
          slot.setTargeting(key, value);
        });

        slot.addService(googletag.pubads());

        document.getElementById(
          `${slotId}-status`
        ).textContent = `${format} ad is loading...`;

        if (format !== "REWARDED") {
          addOutOfPageAdEvents(slot, format, slotId);
        }

        googletag.display(slot);
        adSlots[slotId] = slot;
      } else {
        document.getElementById(
          `${slotId}-status`
        ).textContent = `${format} ads are not supported on this page.`;
      }
    });

    // Clean up the slot when the component is unloaded.
    return () => {
      googletag.cmd.push(() => {
        if (adSlots[slotId]) {
          googletag.destroySlots([adSlots[slotId]]);
          delete adSlots[slotId];
        }
      });
    };
  }, []);

  // Create a container for reporting OOP ad status updates.
  return <div id={`${slotId}-status`}></div>;
}

export function RequestAds() {
  useEffect(() => {
    googletag.cmd.push(() => {
      // Request ads for all ad slots defined up to this point.
      //
      // In many real world scenarios, requesting ads for *all*
      // slots is not optimal. Instead, care should be taken to
      // only refresh newly added/updated slots.
      const slots = Object.values(adSlots);
      googletag.pubads().refresh(slots);
    });
  }, []);

  return null;
}

function addOutOfPageAdEvents(slot, format, id) {
  const slotOnLoad = (event) => {
    if (slot === event.slot) {
      if (format === "INTERSTITIAL") {
        document.getElementById(
          `${id}-status`
        ).innerHTML = `<a href="https://www.example.com">${format} ad is loaded.</a>`;
      } else {
        document.getElementById(
          `${id}-status`
        ).textContent = `${format} ad is loaded.`;
      }

      // Remove the event listener since it's no longer needed.
      googletag.pubads().removeEventListener("slotOnload", slotOnLoad);
    }
  };

  const slotRenderEnded = (event) => {
    if (event.slot === slot && event.isEmpty) {
      document.getElementById(
        `${id}-status`
      ).textContent = `No ad returned for ${format} ad slot.`;

      // Remove the event listener since it's no longer needed.
      googletag
        .pubads()
        .removeEventListener("slotRenderEnded", slotRenderEnded);
    }
  };

  googletag.pubads().addEventListener("slotOnload", slotOnLoad);
  googletag.pubads().addEventListener("slotRenderEnded", slotRenderEnded);
}

/**
 * Determine minimum width and height values for an ad slot container
 * based on the configured slot sizes.
 *
 * This function is only provided for example purposes. See
 * [Minimize layout shift](https://developers.google.com/publisher-tag/guides/minimize-layout-shift)
 * to learn more about strategies for sizing ad slot containers.
 */
function getMinimumSlotSize(size) {
  const maxValue = Number.MAX_VALUE;

  let minW = Number.MAX_VALUE;
  let minH = Number.MAX_VALUE;

  if (Array.isArray(size)) {
    // Convert googletag.SingleSize to googletag.MultiSize for convenience.
    const sizes = size.length <= 2 && !Array.isArray(size[0]) ? [size] : size;

    for (const size of sizes) {
      if (Array.isArray(size) && size[0] !== "fluid") {
        minW = Math.min(size[0], minW);
        minH = Math.min(size[1], minH);
      }
    }
  }

  return minW < maxValue && minH < maxValue
    ? // Static ad slot.
      { width: `300px`, height: `250px` }
    : // Fluid ad slot.
      { minWidth: "50%" };
}
