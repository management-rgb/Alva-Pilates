import type { Metadata } from "next";

/** Shared by direct link only: hidden from search engines, nav and sitemap. */
export const metadata: Metadata = {
  title: "Soirée de Noël RSVP",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
