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
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-cyan bg-clip-text text-transparent">
                Безопасный и быстрый VPN
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Защитите свою конфиденциальность и получите доступ к любому контенту без ограничений
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-cyan hover:opacity-90 transition-opacity shadow-lg hover:shadow-primary/50"
                onClick={openTelegramBot}
                data-testid="button-choose-plan"
              >
                Выбрать тариф
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 backdrop-blur-sm"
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
            className="relative"
          >
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <img
                src={heroImage}
                alt="ARMT VPN Security"
                className="relative rounded-2xl w-full max-w-lg mx-auto shadow-2xl"
                data-testid="img-hero"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
