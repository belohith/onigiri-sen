import type { Metadata } from "next";

const title = "Onigiri Sen Expands to Los Angeles, Opening Its Third West Coast Market at T&T Chino Hills";
const description =
  "The Seattle-born onigiri brand launches a local Los Angeles kitchen to deliver five morning-fresh flavors to T&T Supermarket Chino Hills, starting Dec. 10, 2026.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/press/los-angeles-launch" },
  openGraph: {
    title,
    description,
    url: "/press/los-angeles-launch",
    siteName: "Onigiri Sen",
    type: "article",
    locale: "en_US",
    images: [{ url: "/images/og-la-launch.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-la-launch.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
