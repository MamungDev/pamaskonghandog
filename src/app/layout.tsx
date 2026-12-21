import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wrapped in Time — A Christmas surprise",
  description: "A little Christmas wonder, wrapped just for you.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
