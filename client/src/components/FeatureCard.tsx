import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export default function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Card className="bg-card/40 backdrop-blur-md border-border/50 hover-elevate transition-all duration-300 h-full">
        <CardContent className="p-5 sm:p-6 md:p-7 text-center space-y-3 sm:space-y-4">
          <div className="flex justify-center">
            <div className="p-3 sm:p-4 rounded-lg bg-primary/10">
              <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
            </div>
          </div>
          <h3 className="text-lg sm:text-xl font-bold" data-testid={`text-feature-title-${title.toLowerCase()}`}>
            {title}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${title.toLowerCase()}`}>
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
