import type { Metadata } from "next";
import "../styles/master.css";

import { GoogleAnalytics } from "@/components/ui/molecules/Analytics/GoogleAnalytics";
import { ToastContainer } from "@/components/ui/molecules/Toast/ToastContainer";
import YekanFont from "@/config/fonts/YekanFont";
import DefaultSeo from "@/config/utilities/seo.utils";
import { SITE_URL } from "@/seo";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import ClientPage from "./client-page";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "استیو موبایل | بزرگترین فروشگاه اینترنتی ایران",
  description:
    "استیو موبایل، بزرگترین فروشگاه اینترنتی ایران با تنوع گسترده کالا، ضمانت اصالت، ارسال سریع و پشتیبانی حرفه‌ای.",
  robots: {
    index: true,
    follow: true,
  },
  // for pages that don't go through pageSeoGenerator; the generator sets its own
  openGraph: {
    siteName: DefaultSeo.og.sitename,
    locale: "fa_IR",
    type: "website",
    images: DefaultSeo.image,
  },
  twitter: {
    card: "summary_large_image",
    images: DefaultSeo.twitter.images,
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* Warm up the sockets for the image CDN, the API and analytics so the
            LCP image / first data call don't pay DNS+TLS on the critical path. */}
        <link
          rel="preconnect"
          href="https://storage.c2.liara.space"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://storage.c2.liara.space" />
        <link rel="preconnect" href="https://api.stevemobile.com" />
        <link rel="dns-prefetch" href="https://api.stevemobile.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <meta name="enamad" content="8840088" />
        <meta
          name="google-site-verification"
          content="D5wmoCZmc-k2vDKH3E0RJpebU3cJ3hUUvzXlDq56yaA"
        />
        <meta name="msvalidate.01" content="2D7D25D8251964EEFBB2B44E77475BED" />
        <meta name="seo-platform-verification" content="Qgr3gH6JbNUcSshlKuICdq6B" />
      </head>
      <body className={`${YekanFont.variable} bg-gray-50`}>
        <GoogleAnalytics />

        <NuqsAdapter>
          <ClientPage components={children} />
        </NuqsAdapter>

        <ToastContainer position="bottom-left" />
      </body>
    </html>
  );
};
export default RootLayout;
