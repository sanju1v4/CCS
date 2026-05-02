import { Link, useLocation } from "wouter";
import { Activity } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Intelligence" },
    { href: "/radar", label: "Radar" },
    { href: "/cases", label: "Case Feed" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Activity className="h-5 w-5 text-primary" />
          <span className="font-mono font-bold tracking-tight text-foreground uppercase">
            CARBON<span className="text-primary">CRIME</span>SCENE
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-foreground/80 ${
                  location === link.href ? "text-foreground" : "text-foreground/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </nav>
  );
}