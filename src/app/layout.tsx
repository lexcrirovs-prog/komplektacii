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
  title: "Паровой котел Premium S повышенной заводской готовности",
  description:
    "Подбор парового котла Premium S, комплектации Стандарт, Комфорт или Комфорт Плюс, FV, BDV, деаэратора и автоматики под режим производства.",
  openGraph: {
    title: "Паровой котел повышенной заводской готовности",
    description:
      "3D-конфигуратор и инженерный подбор Premium S с обвязкой, автоматикой, FV, BDV и деаэратором.",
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
