import type { Metadata } from "next";
// @ts-expect-error Next.js processes global CSS imports at build time.
import "./globals.css";

export const metadata: Metadata = {
  title: "Physics — Explore the Laws of Nature",
  description: "ფიზიკის ძირითადი იდეებისა და კანონების თანამედროვე გზამკვლევი.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ka" suppressHydrationWarning><body>{children}</body></html>;
}
