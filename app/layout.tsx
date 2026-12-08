import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERA Product & Project | Product Management & Project Delivery",
  description: "Practical product management and project delivery support by Olusola Ayodeji Ezekiel. Get help defining a product, organising delivery or bringing a complex project under control.",
  openGraph: {
    title: "ERA Product & Project",
    description: "Product Management & Project Delivery Services",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB" data-theme="blue"><body>{children}</body></html>;
}
