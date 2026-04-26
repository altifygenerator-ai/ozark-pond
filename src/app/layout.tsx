import "./globals.css";
import { Inter, Oswald } from "next/font/google";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const headingFont = Oswald({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: "Ozark Pond Services | Pond Cleaning & Maintenance",
  description:
    "Pond cleaning, algae removal, muck removal, water clarity restoration, and waterfall service across Northwest Arkansas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable}`}>
        {children}
      </body>
    </html>
  );
}