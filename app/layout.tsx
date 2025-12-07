import "./globals.css";
import React from "react";
import Script from "next/script";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: "AHFA Tele Mini App",
    description: "A Simple Tele Min App",
};

export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="en">
        <body>
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive"/>
        {children}
        </body>
        </html>
    );
}