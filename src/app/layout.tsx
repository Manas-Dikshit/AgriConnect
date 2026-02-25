import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-poppins"
});

export const metadata: Metadata = {
    title: "SmartAgro | AI-Powered Agronomics",
    description: "Advanced AI-powered soil diagnostics and climate advisory platform.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${poppins.variable} font-sans bg-[#F7F5E9]`}>
                {children}
            </body>
        </html>
    );
}
