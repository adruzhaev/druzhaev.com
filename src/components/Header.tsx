"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { addTransitionType } from "react";

export function Header({
  name,
  titleLine,
}: {
  name: string;
  titleLine: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();
  const isHome = pathname === "/";

  function handleNav(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const direction = isHome ? "forward" : "back";
    const href = isHome ? "/about" : "/";
    startTransition(() => {
      addTransitionType(`nav-${direction}`);
      router.push(href);
    });
  }

  return (
    <header className="flex items-baseline justify-between py-8">
      <div>
        <Link href="/" className="block">
          <h1 className="text-2xl font-medium">
            {name},
            <br />
            <span className="text-muted">{titleLine}</span>
          </h1>
        </Link>
      </div>
      <nav>
        <a
          href={isHome ? "/about" : "/"}
          onClick={handleNav}
          className="text-lg text-foreground hover:text-muted transition-colors"
        >
          {isHome ? "About" : "Home"}
        </a>
      </nav>
    </header>
  );
}
