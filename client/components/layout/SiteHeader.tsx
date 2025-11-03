import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-emerald-500 to-teal-600" />
            <span className="font-extrabold tracking-tight">DEWA AI</span>
          </Link>
          <nav className="ml-6 hidden items-center gap-4 text-sm md:flex">
            <a
              href="#video"
              className="text-muted-foreground hover:text-foreground"
            >
              How it works
            </a>
            <a
              href="#actions"
              className="text-muted-foreground hover:text-foreground"
            >
              Services
            </a>
            <a
              href="#sustain"
              className="text-muted-foreground hover:text-foreground"
            >
              Sustainability
            </a>
            <a
              href="#help"
              className="text-muted-foreground hover:text-foreground"
            >
              Help
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <Input placeholder="Search services" className="w-64" />
            <Button variant="secondary">Search</Button>
          </div>
          <Button
            variant={dark ? "secondary" : "outline"}
            onClick={() => setDark((d) => !d)}
            aria-pressed={dark}
          >
            {dark ? "Light" : "Dark"}
          </Button>
          <Button className="hidden sm:inline-flex">Sign in</Button>
        </div>
      </div>
    </header>
  );
}
