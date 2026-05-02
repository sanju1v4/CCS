import { Link, useLocation } from "wouter";
import { Crosshair, ArrowRight } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/radar", label: "Hotspot Radar" },
    { href: "/cases", label: "Cases" },
    { href: "/about", label: "How It Works" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center px-4">
        <Link
          href="/"
          className="mr-6 flex items-center gap-2 group"
          aria-label="Carbon Crime Scene home"
        >
          <Crosshair className="h-5 w-5 text-primary group-hover:rotate-90 transition-transform duration-500" />
          <span className="font-mono font-bold tracking-tight text-foreground uppercase text-sm">
            CARBON<span className="text-primary">CRIME</span>SCENE
          </span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium font-mono uppercase tracking-widest text-xs">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-foreground ${
                  location === link.href || location.startsWith(link.href + "/")
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/radar"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground font-mono uppercase tracking-widest text-[10px] hover:bg-primary/90 transition-colors shadow-[0_0_18px_rgba(255,122,0,0.4)]"
          >
            Launch Investigation
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
