import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/image_1762369190942.png";

export default function Hero() {
  const openTelegramBot = () => {
    window.open("https://t.me/armt_robot", "_blank");
  };

  const scrollToContacts = () => {
    const element = document.getElementById("contacts");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 md:pt-24">
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6 text-center lg:text-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="bg-gradient-cyan bg-clip-text text-transparent">
                Безопасный и быстрый VPN
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              Защитите свою конфиденциальность и получите доступ к любому контенту без ограничений
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start pt-2">
              <Button
                variant="neon"
                size="lg"
                className="font-semibold w-full sm:w-auto"
                onClick={openTelegramBot}
                data-testid="button-choose-plan"
              >
                Выбрать тариф
              </Button>
              <Button
                variant="neon"
                size="lg"
                className="font-semibold w-full sm:w-auto"
                onClick={scrollToContacts}
                data-testid="button-support"
              >
                Поддержка
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-first lg:order-last mt-8 lg:mt-0"
          >
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <img
                src={heroImage}
                alt="ARMT VPN Security"
                className="relative rounded-2xl w-full max-w-xs sm:max-w-md lg:max-w-lg mx-auto shadow-2xl"
                data-testid="img-hero"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
