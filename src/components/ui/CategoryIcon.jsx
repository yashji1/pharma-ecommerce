import {
  GiPill,
  GiHealthCapsule,
  GiWaterBottle,
  GiMedicinePills,
  GiPowder,
  GiWaterDrop,
  GiMedicines,
} from "react-icons/gi";

const icons = {
  Tablet: GiPill,
  Capsule: GiHealthCapsule,
  Syrup: GiWaterBottle,
  Suspension: GiMedicinePills,
  Sachet: GiPowder,
  Drops: GiWaterDrop,
};

export default function CategoryIcon({ category, className = "h-10 w-10" }) {
  const Icon = icons[category] ?? GiMedicines;
  return <Icon className={className} />;
}
