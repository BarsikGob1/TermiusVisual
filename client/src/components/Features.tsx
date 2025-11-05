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
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-cyan bg-clip-text text-transparent">
              Наши преимущества
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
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
