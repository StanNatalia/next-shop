"use client";
import Link from "next/link";
import React from "react";
import { PAGES } from "../config/pages.config";
import { usePathname, useSelectedLayoutSegment } from "next/navigation";

export function Menu() {
  const pathname = usePathname();

  const segment = useSelectedLayoutSegment();

  console.log("pathname", pathname);
  console.log("segment", segment);

  console.log(pathname);
  return (
    <nav className="flex gap-6 text-white/80">
      <Link className="text-white" href={PAGES.HOME}>
        Home
      </Link>
      <Link className="text-white" href={PAGES.EXPLORE}>
        Explore
      </Link>
      <Link className="text-white" href={PAGES.PROFILE_FAKE}>
        Profile
      </Link>
    </nav>
  );
}

export default Menu;
