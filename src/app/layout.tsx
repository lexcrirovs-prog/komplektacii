import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE_URL, sitePath } from "@/lib/site-path";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kotelgavno.ru"),
  title: "Комплектации парового котла Premium S",
  description:
    "Легкий подбор комплектации парового котла Premium S: Стандарт, Комфорт или Комфорт плюс, FV, BDV, деаэратор, модуляция и экономайзер под режим производства.",
  openGraph: {
    title: "Комплектации парового котла Premium S",
    description:
      "Подбор готового комплекта Premium S с автоматикой, FV, BDV, деаэратором и опциями под режим производства.",
    url: SITE_URL,
    siteName: "Премиум Газ",
    locale: "ru_RU",
    type: "website",
    images: [sitePath("/og.svg")],
  },
  manifest: sitePath("/manifest.webmanifest"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const metrikaId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;

  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <TooltipProvider>{children}</TooltipProvider>
        {metrikaId ? (
          <Script id="ym-counter" strategy="afterInteractive">
            {`
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
              ym(${JSON.stringify(metrikaId)}, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true });
            `}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
