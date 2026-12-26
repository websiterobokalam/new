"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * "Login" for visitors, "Family home" for signed-in parents. Server HTML always says Login.
 * With `osLogin` (OS mode), it is a plain link to the Robokalam OS sign-in for everyone.
 */
export function AccountLink({ osLogin }: { osLogin?: string }) {
  const [inside, setInside] = useState(false);
  useEffect(() => setInside(!osLogin && /(?:^|; )rk_in=1/.test(document.cookie)), [osLogin]);
  if (osLogin) return <a href={osLogin} className="btn btn-primary !min-h-10 !px-4 !py-2 whitespace-nowrap text-sm">Login</a>;
  return (
    <Link href={inside ? "/app" : "/login"} className="btn btn-primary !min-h-10 !px-4 !py-2 whitespace-nowrap text-sm" aria-label={inside ? "Family home" : "Login"}>
      {inside ? <><span className="sm:hidden">Home</span><span className="hidden sm:inline">Family home</span></> : "Login"}
    </Link>
  );
}
