import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import MobileWarningModal from "@/components/MobileWarningModal";
import ContactButton from "@/components/ContactButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "PolyTwin Research",
  description: "Building a Living Digital Twin for Intelligent Polyhouse Management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <MobileWarningModal />
          <Sidebar />
          <main className="main-content">
            <div className="main-content-inner" style={{ position: "relative" }}>
              <ContactButton />
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
