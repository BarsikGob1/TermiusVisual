import { motion } from "framer-motion";
import { Zap, Lock, Globe } from "lucide-react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Zap,
    title: "Высокая скорость",
    description: "Оптимизированные серверы обеспечивают минимальные задержки и максимальную скорость соединения.",
  },
  {
    icon: Lock,
    title: "Полная анонимность",
    description: "Ваши данные надежно защищены современными алгоритмами шифрования.",
  },
  {
    icon: Globe,
    title: "Глобальный доступ",
    description: "Серверы в разных странах позволяют обходить географические ограничения и цензуру.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-20 md:py-24 lg:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            <span className="bg-gradient-cyan bg-clip-text text-transparent">
              Наши преимущества
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
