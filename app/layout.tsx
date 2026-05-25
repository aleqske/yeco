import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "./_components/Navbar";
import { Footer } from "./_components/Footer";
import { ThemeToggle } from "./_components/ThemeToggle";

const sans = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Poppins({
  variable: "--font-display-family",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "YECO: Youth Empowerment in Community Organisation",
  description:
    "YECO is a Nairobi-based Public Benefit Organisation (PBO) working with young people across education, mental wellness, volunteering, environment, equity, and inclusion. Newly constituted, 2026.",
  openGraph: {
    title: "Youth Empowerment in Community Organisation (YECO)",
    description:
      "A neighbour-led, Nairobi-based PBO working with young people across education, mental wellness, environment, equity, and inclusion.",
    type: "website",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-cream-50 text-ink-900 selection:bg-brand-200 selection:text-brand-900 dark:bg-ink-900 dark:text-cream-50 dark:selection:bg-brand-700 dark:selection:text-cream-50">
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <ThemeToggle />
      </body>
    </html>
  );
}
