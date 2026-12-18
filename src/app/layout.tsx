import { VerticalNavbar } from "@/components/Navbar/Vertical/Vertical";
import { Geist, Geist_Mono } from "next/font/google";
import { Button } from "./component/Button/Button";
import type { Metadata } from "next";
import "./globals.css";
import { HorizontalNavbar } from "@/components/Navbar/Horizontal/Horizontal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VI — Interactive map",
  description: "interactive map for GTA VI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <main className="main image">
          <div className="wrapper dark-bg">
            <div className="navbar-top">
              <HorizontalNavbar />
            </div>
            <div className="flex w-full h-full">
              <div className="navbar-left">
                <div className="w-full h-full p-3 flex flex-col gap-4">
                  <div className="w-full h-14 flex text-center justify-center items-center">
                    <p className="font-bold text-white text-3xl first-letter:text-candy">
                      VI
                    </p>
                  </div>
                  <Button />
                </div>
                <VerticalNavbar />
              </div>
              {children}
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
