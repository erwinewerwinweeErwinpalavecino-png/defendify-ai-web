import "./css/style.css";

import { Inter } from "next/font/google";
import localFont from "next/font/local";

import type { Metadata } from "next";
import { description, productionOrigin, title } from "./site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const nacelle = localFont({
  src: [
    {
      path: "../public/fonts/nacelle-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/nacelle-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/nacelle-semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/nacelle-semibolditalic.woff2",
      weight: "600",
      style: "italic",
    },
  ],
  variable: "--font-nacelle",
  display: "swap",
});

const origin = productionOrigin();

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/defendify.svg" },
  openGraph: { title, description, type: "website", locale: "es_CL", siteName: "Defendify AI", url: origin },
  twitter: { card: "summary", title, description },
  robots: { index: Boolean(origin), follow: Boolean(origin) },
  ...(origin && { metadataBase: new URL(origin), alternates: { canonical: "/" } }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${nacelle.variable} bg-gray-950 font-inter text-base text-gray-200 antialiased`}
      >
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
