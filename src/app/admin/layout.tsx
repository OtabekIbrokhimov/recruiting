import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Prime Dispatch & Recruiting",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-full bg-bg text-text">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--accent-glow),_transparent_55%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
