import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu Treino",
  description: "Sua rotina. Seu ritmo. Sua evolução.",
  manifest: "/manifest.webmanifest",
  applicationName: "Meu Treino",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Meu Treino" },
};
export const viewport: Viewport = {
  themeColor: "#172d35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
