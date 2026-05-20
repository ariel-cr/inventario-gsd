"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeftRight, Boxes, PlusSquare, ReceiptText } from "lucide-react";

const links = [
  { href: "/productos", label: "Productos", icon: Boxes },
  { href: "/movimientos", label: "Movimientos", icon: ArrowLeftRight },
  { href: "/ventas", label: "Ventas", icon: ReceiptText },
  { href: "/nuevo-producto", label: "Nuevo producto", icon: PlusSquare },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        backgroundColor: "#D9E2EC",
        width: "260px",
        padding: "32px 20px",
        borderRight: "1px solid rgba(50, 70, 90, 0.12)",
        minHeight: "100vh",
      }}
    >
      <div style={{ marginBottom: "32px" }}>
        <p
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "28px",
            fontWeight: 700,
            color: "#233241",
            margin: 0,
          }}
        >
          Inventario
        </p>
        <p style={{ margin: "8px 0 0", color: "#4E6172" }}>
          Panel administrativo simple
        </p>
      </div>

      <nav style={{ display: "grid", gap: "12px" }}>
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "14px 16px",
                borderRadius: "12px",
                textDecoration: "none",
                backgroundColor: active ? "#C26D3A" : "rgba(255,255,255,0.55)",
                color: active ? "#FFF8F2" : "#233241",
                fontWeight: 600,
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
