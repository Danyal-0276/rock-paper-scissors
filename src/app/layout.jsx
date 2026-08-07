import { DM_Sans, Syne } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "@/styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Rock Paper Scissors",
  description:
    "Play Rock Paper Scissors locally, vs the computer (Easy/Normal/Hard), or online with a room code.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
