import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavBar";



export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Navbar /> 
        <main>{children}</main>
      </body>
    </html>
  );
}
