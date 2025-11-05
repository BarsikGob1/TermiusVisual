import PricingCard from "../PricingCard";

export default function PricingCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PricingCard
        title="До 5 устройств"
        description="Идеально для личного использования"
        tiers={[
          { duration: "1 месяц", price: "130₽" },
          { duration: "3 месяца", price: "300₽" },
          { duration: "12 месяцев", price: "1000₽" },
        ]}
      />
    </div>
  );
}
