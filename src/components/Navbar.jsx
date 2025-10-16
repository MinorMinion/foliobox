import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simple smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
  };

  // Close mobile menu when pressing Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Main Navigation Bar */}
      <nav
        className={cn(
          "fixed w-full top-0 left-0 z-50 transition-all duration-300",
          isScrolled 
            ? "py-3 bg-background/95 backdrop-blur-md border-b border-border shadow-sm" 
            : "py-5 bg-background/80 backdrop-blur-md"
        )}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="text-xl font-bold text-primary flex items-center hover:scale-105 transition-transform cursor-pointer bg-transparent border-none"
          >
            <img className="pr-4" src="./Mehmood_Logo.svg" alt="Mehmood Shaida Logo" />
            
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.href.replace('#', ''))}
                className="text-foreground/80 hover:text-primary transition-colors duration-300 font-medium py-2 cursor-pointer bg-transparent border-none"
              >
                {item.name}
              </button>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-foreground hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/10"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background transition-all duration-300 md:hidden",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Mobile Menu Content */}
        <div className="flex flex-col items-center justify-center h-full pt-20 pb-10 px-6">
          {/* Navigation Links */}
          <div className="flex flex-col space-y-6 w-full max-w-sm">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.href.replace('#', ''))}
                className="text-2xl font-medium text-foreground hover:text-primary transition-all duration-300 py-4 px-6 rounded-xl hover:bg-primary/10 text-center border border-transparent hover:border-primary/20 cursor-pointer bg-transparent border-none"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Close Instructions */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm">
              Click anywhere outside to close
            </p>
          </div>
        </div>
      </div>

      {/* Backdrop Click Area - Closes menu when clicking outside */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};