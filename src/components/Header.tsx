import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Portafolio", href: "/portafolio", isRoute: true },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Contacto", href: "/#contacto" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        <HashLink smooth to="/#inicio" className="flex items-center gap-3">
          <img src={logo} alt="Luis Gerardo A.R" className="h-10 w-auto invert" />
          <span className="font-display text-lg font-bold text-primary-foreground tracking-tight">
            LUIGI
          </span>
        </HashLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                to={item.href}
                className="text-primary-foreground/80 hover:text-primary-foreground font-body text-sm tracking-wide hover-underline-accent transition-colors duration-200"
              >
                {item.label}
              </Link>
            ) : (
              <HashLink
                smooth
                key={item.href}
                to={item.href}
                className="text-primary-foreground/80 hover:text-primary-foreground font-body text-sm tracking-wide hover-underline-accent transition-colors duration-200"
              >
                {item.label}
              </HashLink>
            )
          )}
          <HashLink
            smooth
            to="/#contacto"
            className="bg-accent text-accent-foreground px-5 py-2.5 text-sm font-semibold rounded-sm hover:bg-accent/90 transition-colors duration-200"
          >
            Cotizar Proyecto
          </HashLink>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-primary-foreground p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary/98 backdrop-blur-md overflow-hidden"
          >
            <nav className="flex flex-col items-center gap-6 py-8">
              {navItems.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-primary-foreground text-lg font-display"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <HashLink
                    smooth
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-primary-foreground text-lg font-display"
                  >
                    {item.label}
                  </HashLink>
                )
              )}
              <HashLink
                smooth
                to="/#contacto"
                onClick={() => setMobileOpen(false)}
                className="bg-accent text-accent-foreground px-6 py-3 font-semibold rounded-sm"
              >
                Cotizar Proyecto
              </HashLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
