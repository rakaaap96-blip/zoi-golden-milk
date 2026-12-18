import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zoi Golden Milk — Hangatkan Harimu dengan Rempah Alami",
  description:
    "Kenali Zoi Golden Milk, minuman herbal susu kambing Etawa dengan kunyit dan enam rempah pilihan. Temukan kandungan, manfaat, dan pilihan paketnya.",
  keywords: [
    "Zoi Golden Milk",
    "susu kambing etawa",
    "minuman herbal",
    "golden milk",
    "kunyit dan rempah",
  ],
  openGraph: {
    title: "Zoi Golden Milk — Ritual Hangat dari Rempah Pilihan",
    description:
      "Jelajahi minuman herbal susu kambing Etawa dengan kunyit dan rempah pilihan.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${lora.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
