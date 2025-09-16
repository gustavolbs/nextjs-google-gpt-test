"use client";
import { destroySlots, refresh } from "goopubtag-gustavolbs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FC, PropsWithChildren, useEffect, useTransition } from "react";

export const AdProvider: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();

  // useEffect(() => {
  //   // destrói todos os slots ao navegar
  //   destroySlots();
  //   refresh();
  // }, [pathname]);

  return children;
};
