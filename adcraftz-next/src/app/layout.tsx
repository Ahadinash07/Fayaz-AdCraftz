import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AdCraftz - Best Digital Marketing Agency in Hyderabad",
  description:
    "AdCraftz is the best digital marketing agency in Hyderabad. From strategy to execution, we craft digital journeys that turn clicks into customers.",
  authors: [{ name: "AdCraftz" }],
  openGraph: {
    title: "AdCraftz - Best Digital Marketing Agency in Hyderabad",
    description:
      "From strategy to execution, we craft digital journeys that turn clicks into customers. SEO, Social Media, PPC & Web Development.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@AdCraftz",
  },
  other: {
    "theme-color": "#f8fafc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="system" storageKey="adcraftz-theme">
          <TooltipProvider>
            <AnimatedBackground />
            <Toaster />
            <Sonner />
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
