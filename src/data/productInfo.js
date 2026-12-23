import { compositions } from "./compositions";
import { salts } from "./salts";

export function getComposition(slug) {
  const entry = compositions[slug];
  if (!entry) return null;
  return {
    ...entry,
    salts: entry.salts.map((s) => ({ ...s, ...salts[s.name] })),
  };
}

// "Aceclofenac 100 mg + Paracetamol 325 mg"
export function compositionLine(slug, { withStrength = true } = {}) {
  const entry = compositions[slug];
  if (!entry) return "";
  return entry.salts
    .map((s) => (withStrength && s.strength ? `${s.name} ${s.strength}` : s.name))
    .join(" + ");
}
