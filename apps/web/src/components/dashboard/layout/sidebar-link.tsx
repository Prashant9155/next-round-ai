"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";

type SidebarLinkProps = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const SidebarLink = ({
  label,
  href,
  icon: Icon,
}: SidebarLinkProps) => {
  const pathname = usePathname();

  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
        isActive
          ? "bg-blue-500/10 text-white"
          : "text-slate-300 hover:bg-white/5 hover:text-white"
      }`}
    >
      <Icon className="h-5 w-5" />

      <span>{label}</span>
    </Link>
  );
};

export default SidebarLink;