import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/noto-serif";
import "@fontsource/pt-serif/400.css";
import "@fontsource/pt-serif/700.css";
import "./globals.css";
import { aboutMe } from "@/data/aboutme";
import { customMetadata } from "@/data/title-description";

export const metadata: Metadata = {
  title: customMetadata.title || aboutMe.name,
  description: customMetadata.description || aboutMe.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="">{children}</main>
        <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-[#FFFCF8]">
          <div className="mx-auto grid max-w-screen-lg justify-items-center gap-3 px-8 py-6 text-center md:grid-cols-[1fr_auto_1fr] md:items-center">
            <div className="text-sm text-neutral-600 md:justify-self-start md:text-left">
              <p>
                © {new Date().getFullYear()} {aboutMe.name}.
              </p>
              {aboutMe.secretDescription && (
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-4">
                  {aboutMe.secretDescription}
                </p>
              )}
            </div>
            <div className="md:col-start-3 md:row-start-1 md:justify-self-end">
              <p className="text-sm text-neutral-500">
                Built with{" "}
                <a
                  href="https://github.com/tovacinni/research-website-template"
                  className="underline hover:text-neutral-800 dark:hover:text-neutral-300 transition-colors"
                >
                  research-website-template
                </a>
              </p>
            </div>
            <a
              href="https://mapmyvisitors.com/web/1c9p7"
              className="block max-w-full rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:col-start-2 md:row-start-1"
            >
              {/* The browser requests the map directly so each visit can be counted. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://mapmyvisitors.com/map.png?d=UTEX4-nk3kNIF_5DFe7mfDGAR_YxmqweiTdn0K0crts&cl=b5bcb8&co=fffcf8&ct=515953&w=180"
                alt="Visitor map and pageviews. View detailed visitor statistics."
                width={180}
                height={112}
                className="block h-auto max-w-full"
              />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
