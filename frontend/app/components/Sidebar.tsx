"use client";

import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Info, List, Search, Newspaper, ContactRound } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";
import { usePathname } from "next/navigation";

const items: { title: string; url: string; icon: React.FC }[] = [
  { title: "About", url: "/about", icon: () => <Info /> },
  { title: "Species List", url: "/list", icon: () => <List /> },
  { title: "Identify", url: "/identifier", icon: () => <Search /> },
  { title: "News", url: "/news", icon: () => <Newspaper /> },
  { title: "Connect", url: "/socials", icon: () => <ContactRound /> },
];

export function AppSidebar() {
  const { open } = useSidebar();
  const path = usePathname();

  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/">
              <span className="w-fit">
                {open && (
                  <h1 className="font-bold text-2xl hover:underline underline-offset-5 text-center">
                    Anidex
                  </h1>
                )}
                {/* TODO: change to Anidex logo */}
                {!open && <h1 className="font-bold text-2xl text-center">A</h1>}
              </span>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {items.map((item) => {
                const isActive = path === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <Link href={item.url}>
                      <SidebarMenuButton isActive={isActive}>
                        <item.icon />
                        {open && <span>{item.title}</span>}
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <ThemeToggle />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
