import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERA Product & Project | Product, Project & Construction Consultancy",
  description: "ERA Product & Project brings product management, project delivery and practical construction consultancy together.",
  openGraph: {
    title: "ERA Product & Project",
    description: "Product Management & Project Delivery Services",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB" data-theme="cream"><body>{children}</body></html>;
}
