import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Cosmic AI Hub",
  description: "Experience the ultimate cosmic futuristic AI and cyber tech interactive hub.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-100 relative overflow-x-hidden">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
