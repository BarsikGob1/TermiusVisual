import { useState } from "react";
import { Shield, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border/50 shadow-lg"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            <span className="text-lg sm:text-xl font-bold bg-gradient-cyan bg-clip-text text-transparent">
              ARMT VPN
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm lg:text-base text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-features"
            >
              Возможности
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm lg:text-base text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-pricing"
            >
              Цены
            </button>
            <button
              onClick={() => scrollToSection("contacts")}
              className="text-sm lg:text-base text-foreground hover:text-primary transition-colors font-medium"
              data-testid="link-contacts"
            >
              Контакты
            </button>
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 pt-4 pb-2 border-t border-border/30 mt-3">
                <button
                  onClick={() => scrollToSection("features")}
                  className="text-left text-foreground hover:text-primary hover:bg-primary/5 transition-all py-3 px-3 rounded-md font-medium"
                  data-testid="link-features-mobile"
                >
                  Возможности
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="text-left text-foreground hover:text-primary hover:bg-primary/5 transition-all py-3 px-3 rounded-md font-medium"
                  data-testid="link-pricing-mobile"
                >
                  Цены
                </button>
                <button
                  onClick={() => scrollToSection("contacts")}
                  className="text-left text-foreground hover:text-primary hover:bg-primary/5 transition-all py-3 px-3 rounded-md font-medium"
                  data-testid="link-contacts-mobile"
                >
                  Контакты
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
