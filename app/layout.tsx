import type { Metadata } from "next";
import StyledJsxRegistry from "./registry";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anchor Mountain — Website Build Proposal",
  description: "Prepared by Auving Integrated Intelligence Inc.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledJsxRegistry>{children}</StyledJsxRegistry>
      </body>
    </html>
  );
}