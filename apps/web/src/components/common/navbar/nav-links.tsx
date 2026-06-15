import Link from "next/link";
import { NAV_LINKS } from "@/constants/navigation";

const NavLinks = () => {
  return (
    <div className="hidden items-center gap-8 md:flex">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="group relative text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-white"
        >
          {link.label}

          <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full" />
        </Link>
      ))}
    </div>
  );
};

export default NavLinks;