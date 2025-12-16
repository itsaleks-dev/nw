import type { ReactNode } from "react";

import { AppLoader } from "@/shared/ui/app-loader";
import { useAppBootstrap } from "./useAppBootstrap";
import { ScrollManager } from "../providers";

interface Props {
  children: ReactNode;
}

export function AppBootstrap({ children }: Props) {
  const { ready } = useAppBootstrap();

  if (!ready) {
    return <AppLoader />;
  }

  return (
    <>
      <ScrollManager />
      {children}
    </>
  );
}
