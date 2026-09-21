import type { Metadata } from "next";
import "./globals.css";
import { defaultTheme, themes, themeToCssVariables } from "../design-system/colors";

export const metadata: Metadata = {
  title: "Common core — Design study",
  description: "A shared visual language. Precise in its construction. Effortless in use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={themeToCssVariables(themes[defaultTheme])}>
      <body>
        {children}
      </body>
    </html>
  );
}
