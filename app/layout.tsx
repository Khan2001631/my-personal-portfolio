import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Mohammad Khan | Full Stack Engineer",
    description: "Portfolio of Mohammad Khan, a Full Stack Engineer specializing in React, Spring Boot, and robust architectures.",
    openGraph: {
        title: "Mohammad Khan | Full Stack Engineer",
        description: "Portfolio of Mohammad Khan, a Full Stack Engineer specializing in React, Spring Boot, and robust architectures.",
        type: "website",
    },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="en" suppressHydrationWarning className="scroll-smooth">
            <body className={`${inter.variable} font-sans min-h-screen flex flex-col`}>
                <Providers>
                    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                        <Header />
                        <main className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 pt-24">
                            {children}
                        </main>
                        <Footer />
                    </ThemeProvider>
                </Providers>
            </body>
        </html>
    );
}
