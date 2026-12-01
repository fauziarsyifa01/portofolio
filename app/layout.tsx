import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Planning Portfolio | Project Atlas & CV",
  description: "Portfolio perencanaan wilayah dan kota: profil, CV, serta atlas proyek interaktif.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
