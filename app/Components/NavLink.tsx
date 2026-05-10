"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ name, path }: { name: string; path: string }) {
  const pathname = usePathname();
  const isActive = pathname === path;

  return (
    <li>
      <Link
        href={path}
        className={`relative py-2 px-1 text-sm font-medium transition-all duration-300
          ${isActive ? "text-blue-400" : "text-slate-400 hover:text-slate-100"}`}
      >
        {name}
        {isActive && (
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full" />
        )}
      </Link>
    </li>
  );
}