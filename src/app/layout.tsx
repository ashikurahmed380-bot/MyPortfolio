import type { Metadata } from "next";
import "../index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdrshikur Ahmed | Full-Stack Developer",
  description:
    "Portfolio of Abdrshikur Ahmed, a full-stack developer building responsive interfaces, reliable backend systems, and polished web experiences.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
