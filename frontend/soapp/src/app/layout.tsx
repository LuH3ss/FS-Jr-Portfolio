import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lucas Hess",
  description:
    "Desarrollador web fullstack junior en Buenos Aires. Interfaces, servicios e integración de inteligencia artificial.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.className} bg-white text-neutral-950 antialiased`}>
        {children}
      </body>
    </html>
  );
}
