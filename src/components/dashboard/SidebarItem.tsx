"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarItemProps {
  href: string;
  icon: React.ReactNode;
  label: string;
}

export const SidebarItem = ({ href, icon, label }: SidebarItemProps) => {
  const activePage = usePathname();

  return (
    <li>
      <Link
        href={`${href}`}
        className={`px-4 py-3 flex items-center space-x-4
        ${
          activePage === href
            ? "relative  rounded-xl text-white bg-linear-to-r from-sky-600 to-cyan-400"
            : "rounded-md group hover:bg-linear-to-r hover:bg-sky-600 hover:text-white"
        }
        `}
      >
        {icon}
        <span className="mr-1 font-medium">
          {label}
        </span>
      </Link>
    </li>
  );
};

