"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * "Login" for visitors; once signed in on the website, a link home. Server HTML always says Login.
 * Login always opens the door page, which sends families on to Robokalam OS (in OS mode) and
 * schools and Kalamites to their portals. In OS mode only portal users sign in on the website,
 * so the signed-in label is "My dashboard" rather than "Family home".
 */
export function AccountLink({ osMode = false }: { osMode?: boolean }) {
  const [inside, setInside] = useState(false);
  useEffect(() => setInside(/(?:^|; )rk_in=1/.test(document.cookie)), []);
  const home = osMode ? "My dashboard" : "Family home";
  return (
    <Link href={inside ? "/app" : "/login"} className="btn btn-primary !min-h-10 !px-4 !py-2 whitespace-nowrap text-sm" aria-label={inside ? home : "Login"}>
      {inside ? <><span className="sm:hidden">Home</span><span className="hidden sm:inline">{home}</span></> : "Login"}
    </Link>
  );
}
