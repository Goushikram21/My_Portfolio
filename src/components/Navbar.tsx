import { useState } from "react";
import { Menu, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-base sm:text-lg font-bold text-foreground"
        >
          Goushikram <span className="text-accent">B.V</span>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button asChild className="btn-primary">
            <a href="/resume.pdf" download="Goushikram_BV_Resume.pdf">
              <Download className="w-4 h-4" />
              Resume
            </a>
          </Button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="text-foreground">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] sm:w-[320px] flex flex-col">
              <SheetTitle className="text-left">Goushikram B.V</SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation links
              </SheetDescription>

              <nav className="mt-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className="rounded-lg px-4 py-3 text-left text-base font-medium text-foreground hover:bg-accent/10 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="mt-auto pt-6">
                <Button asChild className="btn-primary w-full justify-center">
                  <a href="/resume.pdf" download="Goushikram_BV_Resume.pdf">
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
