import { motion } from "framer-motion";
import PricingCard from "./PricingCard";

const plans = [
  {
    title: "До 3 устройств",
    description: "Идеально для одного пользователя",
    tiers: [
      { duration: "1 месяц", price: "100₽" },
      { duration: "3 месяца", price: "250₽" },
      { duration: "12 месяцев", price: "900₽" },
    ],
    highlighted: false,
  },
  {
    title: "До 5 устройств",
    description: "Для личного использования",
    tiers: [
      { duration: "1 месяц", price: "130₽" },
      { duration: "3 месяца", price: "300₽" },
      { duration: "12 месяцев", price: "1000₽" },
    ],
    highlighted: true,
  },
  {
    title: "До 10 устройств",
    description: "Для семьи или команды",
    tiers: [
      { duration: "1 месяц", price: "170₽" },
      { duration: "3 месяца", price: "400₽" },
      { duration: "12 месяцев", price: "1200₽" },
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-20 md:py-24 lg:py-28 relative bg-card/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            <span className="bg-gradient-cyan bg-clip-text text-transparent">
              Наши тарифы
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.title}
              title={plan.title}
              description={plan.description}
              tiers={plan.tiers}
              highlighted={plan.highlighted}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
