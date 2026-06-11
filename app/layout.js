import "./globals.css";
import { Archivo, Barlow } from "next/font/google";
import Providers from "@/components/Providers";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata = {
  title: "Uprising Nutrition & Training | Group CrossFit on Florida's Gulf Coast",
  description:
    "A friendly group-class gym for every level. Coach-led CrossFit, nutrition coaching, and a real community. Your first workout is free.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${barlow.variable}`}>
      <body className="bg-cream text-ink font-sans overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
