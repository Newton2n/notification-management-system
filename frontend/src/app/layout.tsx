import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notify — Admin Notification Management System",
  description:
    "Simulated multi-channel notification dashboard demonstrating Python OOP inheritance and polymorphism",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF7F2] text-[#303841] antialiased">
        {children}
      </body>
    </html>
  );
}
