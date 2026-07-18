import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  Geist,
  Geist_Mono,
  Atkinson_Hyperlegible,
  Inter_Tight,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/Sidebar";
import { background, text } from "./styles/colors";
import Image from "next/image";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter_Tight({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anidex",
  description: "A comprehensive guide to the world's species",
};

const images: { relURL: string; alt: string; credit: React.ComponentType }[] = [
  {
    relURL: "/daniil-silantev-3pW91fGAKiE-unsplash.jpg",
    alt: "Misty forest landscape with warm sunlight breaking through",
    credit: () => (
      <p>
        Photo by{" "}
        <a href="https://unsplash.com/@betagamma?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">
          Daniil Silantev
        </a>{" "}
        on{" "}
        <a href="https://unsplash.com/photos/misty-forest-landscape-with-warm-sunlight-breaking-through-3pW91fGAKiE?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">
          Unsplash
        </a>
      </p>
    ),
  },
];

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth h-full no-scrollbar"
      suppressHydrationWarning
    >
      <body
        className={`${atkinson.variable} ${inter.variable} min-h-screen antialiased`}
      >
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <SidebarProvider>
            <AppSidebar />
            <TooltipProvider>
              {/* <main className="relative min-h-screen">
                <div className="absolute top-0 left-0 mt-15">
                  <SidebarTrigger />
                </div>
                <div className="flex-1 flex items-center justify-center">
                  {children}
                </div>
              </main> */}
              <main className="flex flex-col min-h-screen pt-5 pb-15 ml-2">
                <div className="fixed inset-0 z-0">
                  <Image
                    src={images[0].relURL}
                    alt={images[0].alt}
                    fill
                    className="object-cover blur-[2px] scale-105"
                  ></Image>
                </div>
                <div
                  className={`fixed inset-0 z-0 bg-[#f4f3f2]/20 dark:bg-[#0a0a0a]/20 mix-blend-multiply`}
                ></div>
                <div className="fixed z-10">
                  <SidebarTrigger />
                </div>
                <div className="relative z-10 mt-10">{children}</div>
              </main>
            </TooltipProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
