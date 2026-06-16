import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Singh Chicken – Taste That Stays With You | Kanpur",
  description:
    "Premium tandoori, BBQ, biryani & more. Order now via WhatsApp from Singh Chicken, Kanpur Nagar. Fresh, Hygienic, Delicious.",
  keywords: "Singh Chicken, Kanpur, Tandoori, Biryani, BBQ, Chicken, Order Online, Non-Veg",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
