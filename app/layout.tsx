import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WATurnos – Turnos y cobros por WhatsApp",
  description: "WATurnos reduce no-shows con señas por Mercado Pago y recordatorios automáticos por WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
