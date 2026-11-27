import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/providers/TransitionProvider";
import SideNav from "@/components/SideNav";
import SmoothScroll from "@/providers/SmoothScroll";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: {
        default: "Harsh Asoriya | Full Stack MERN Developer",
        template: "%s | Harsh Asoriya",
    },
    description:
        "Portfolio of Harsh Asoriya, a Full Stack MERN Developer based in Mumbai building fast, scalable, and user-focused web applications.",
    keywords: [
        "Harsh Asoriya",
        "Full Stack Developer",
        "MERN Stack Developer",
        "React Developer",
        "Next.js Portfolio",
        "Web Developer Mumbai",
    ],
    authors: [{ name: "Harsh Asoriya" }],
    openGraph: {
        title: "Harsh Asoriya | Full Stack MERN Developer",
        description:
            "Portfolio of Harsh Asoriya, a Full Stack MERN Developer based in Mumbai building fast, scalable, and user-focused web applications.",
        type: "website",
    },
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <SmoothScroll>
                    <TransitionProvider>

                        <SideNav />

                        {children}
                    </TransitionProvider>
                </SmoothScroll>
            </body>
        </html>
    );
}
