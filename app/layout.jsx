
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import DashboardShell from "./../Components/layout/Dashboardshell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NOVA Admin",
  description: "E-commerce Admin Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DashboardShell>
          {children}
        </DashboardShell>
      </body>
    </html>
  );
}
