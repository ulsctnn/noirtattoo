"use client";

import { usePathname } from "next/navigation";

// Geçiş animasyonu CSS ile yapılır (framer-motion değil): içerik opacity:0 ile
// SSR edilmez, yani JS hydrate olmasa/patlasa bile sayfa her zaman görünür.
// key={pathname} → route değişince div remount olur ve fade yeniden tetiklenir.
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-fade">
      {children}
    </div>
  );
}
