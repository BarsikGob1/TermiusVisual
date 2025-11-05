import FeatureCard from "../FeatureCard";
import { Zap } from "lucide-react";

export default function FeatureCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <FeatureCard
        icon={Zap}
        title="Высокая скорость"
        description="Оптимизированные серверы обеспечивают минимальные задержки и максимальную скорость соединения."
      />
    </div>
  );
}
