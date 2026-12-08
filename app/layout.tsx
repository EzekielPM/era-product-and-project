import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERA Product & Project | Product Management & Project Delivery",
  description: "ERA Product & Project provides practical product management, customer experience and project delivery support for businesses.",
  openGraph: {
    title: "ERA Product & Project",
    description: "Product Management & Project Delivery Services",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB" data-theme="blue"><body>{children}</body></html>;
}
