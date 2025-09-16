"use client";
import { destroySlots, refresh } from "goopubtag-gustavolbs";
import { PropsWithChildren, useEffect } from "react";

export default function PageTemplate({ children }: PropsWithChildren) {
  useEffect(() => {
    return () => {
      destroySlots();
    };
  }, []);
  return children;
}
