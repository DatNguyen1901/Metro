import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const fallbackSiteUrl = "https://chungcumetrotowerankhanh.com";

function getMetadataBase() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;

  try {
    const url = new URL(siteUrl);
    return url.protocol === "http:" || url.protocol === "https:" ? url : new URL(fallbackSiteUrl);
  } catch {
    return new URL(fallbackSiteUrl);
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Metro Tower An Khánh",
    template: "%s | Metro Tower An Khánh",
  },
  description:
    "Landing page dự án Metro Tower An Khánh: căn hộ thương mại, nhà ở, shophouse tại Sơn Đồng - An Khánh, Hà Nội.",
  openGraph: {
    title: "Metro Tower An Khánh",
    description: "Căn hộ thương mại số lượng giới hạn tại cửa ngõ phía Tây Hà Nội.",
    images: ["/assets/HeroBanner.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
