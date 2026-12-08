import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERA Product & Project | Clarity. Structure. Delivery.",
  description: "Product management and project delivery services by Olusola Ayodeji Ezekiel. Turning business ideas into clearly defined products and well-managed delivery.",
  metadataBase: new URL("https://era-product-and-project.vercel.app"),
  openGraph: {
    title: "ERA Product & Project",
    description: "Product Management & Project Delivery Services",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
