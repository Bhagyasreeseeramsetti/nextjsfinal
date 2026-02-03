import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ClearStorage from "@/app/components/ClearStorage";
import "./globals.css";

export const metadata: Metadata={
  title:{
    default:"Learning Platform",
    template:"%s |Learning Platform",
  },
  description:"A modern learning platform built with Next.js",
  applicationName:"Learning platform",
  generator:"next.js",
};

export default function RootLayout({
  children,
}:{
  children:React.ReactNode;
}){
  return(
    <html lang="en">
      <body>
        <div className="page-container">
        <Header/>

        <main className="content">{children}</main>
        <ClearStorage/>
        <Footer/>
        </div>
      </body>
    </html>
  );
}

