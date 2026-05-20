import type { Metadata } from "next";
import { ReactNode } from "react";
import { AppSidebar } from "@/components/app-sidebar";

export const metadata: Metadata = {
  title: "Inventario Simple",
  description: "Panel administrativo simple para gestionar catalogo de productos",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          fontFamily:
            '"Source Sans 3", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
          backgroundColor: "#F4F1EA",
          color: "#233241",
          ["--font-heading" as string]:
            '"Space Grotesk", "Avenir Next", "Segoe UI", sans-serif',
          ["--font-body" as string]:
            '"Source Sans 3", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
        }}
      >
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <AppSidebar />
          <main
            style={{
              flex: 1,
              minWidth: 0,
              padding: "clamp(20px, 4vw, 32px)",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "1280px",
                margin: "0 auto",
                minHeight: "100%",
              }}
            >
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
