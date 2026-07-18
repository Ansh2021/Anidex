"use client";

import { useSidebar } from "@/components/ui/sidebar";

export default function Home() {
  const { open, openMobile, isMobile } = useSidebar();

  const sidebarWidth =
    isMobile && openMobile
      ? "18rem"
      : !isMobile && open
        ? "16rem"
        : !isMobile && !open
          ? "3rem"
          : "0rem";

  return (
    <div
      style={{ "--sidebar-width": sidebarWidth } as React.CSSProperties}
      className={`flex flex-col min-w-[calc(100vw-var(--sidebar-width))] min-h-full justify-center items-center`}
    >
      <h1>HI</h1>
    </div>
  );
}
