"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { basePath } from "@/i18n/locales";

/** A header link that knows when it names the page being read. */
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const here = basePath(usePathname()).path === basePath(href).path && !href.includes("#");
  return (
    <Link href={href} aria-current={here ? "page" : undefined} className="navlink font-semibold">
      {children}
    </Link>
  );
}
