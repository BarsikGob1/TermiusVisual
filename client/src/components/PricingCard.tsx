import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingTier {
  duration: string;
  price: string;
}

interface PricingCardProps {
  title: string;
  description: string;
  tiers: PricingTier[];
  highlighted?: boolean;
  delay?: number;
}

export default function PricingCard({ title, description, tiers, highlighted = false, delay = 0 }: PricingCardProps) {
  const openTelegramBot = () => {
    window.open("https://t.me/armt_robot", "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Card
        className={`bg-card/40 backdrop-blur-md border-border/50 hover-elevate transition-all duration-300 h-full flex flex-col ${
          highlighted ? "border-primary/50 shadow-lg shadow-primary/20" : ""
        }`}
      >
        <CardHeader className="space-y-2 pb-4">
          <CardTitle className="text-xl sm:text-2xl" data-testid={`text-plan-${title.toLowerCase()}`}>
            {title}
          </CardTitle>
          <p className="text-sm sm:text-base text-muted-foreground" data-testid={`text-plan-desc-${title.toLowerCase()}`}>
            {description}
          </p>
        </CardHeader>
        <CardContent className="space-y-5 sm:space-y-6 flex-1 flex flex-col">
          <div className="space-y-2 sm:space-y-3 flex-1">
            {tiers.map((tier) => (
              <div key={tier.duration} className="flex items-center justify-between py-2 sm:py-2.5">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm sm:text-base" data-testid={`text-tier-${tier.duration}`}>{tier.duration}</span>
                </div>
                <span className="font-bold text-base sm:text-lg" data-testid={`text-price-${tier.duration}`}>
                  {tier.price}
                </span>
              </div>
            ))}
          </div>
          <Button
            variant="neon"
            size="lg"
            className="w-full font-semibold mt-auto"
            onClick={openTelegramBot}
            data-testid={`button-choose-${title.toLowerCase()}`}
          >
            Выбрать
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
