const CONFIG_LABEL_RE = /^(\d+\+?)\s*BHK(?:\s+(.+))?$/i;
const SIZE_SUFFIX_RE = /\s*\([^)]+\)\s*$/;

function stripSizeSuffix(label: string) {
  return label.replace(SIZE_SUFFIX_RE, "").trim();
}

function sortBhkKeys(a: string, b: string) {
  const delta = parseInt(a, 10) - parseInt(b, 10);
  return Number.isFinite(delta) && delta !== 0 ? delta : a.localeCompare(b);
}

// All BHKs first, then every unit type, e.g. "4, 5 BHK Flat/Apartment, Duplex, Powder Room"
export function formatPropertyConfigurationLabel(labels: string[]): string {
  const bhks = new Set<string>();
  const unitTypes = new Set<string>();

  for (const raw of labels) {
    const label = stripSizeSuffix(raw);
    if (!label) continue;

    const match = CONFIG_LABEL_RE.exec(label);
    if (!match) {
      unitTypes.add(label);
      continue;
    }

    bhks.add(match[1]);
    const unitType = match[2]?.trim();
    if (unitType) unitTypes.add(unitType);
  }

  const bhkPart = bhks.size ? `${[...bhks].sort(sortBhkKeys).join(", ")} BHK` : "";
  return [bhkPart, [...unitTypes].join(", ")].filter(Boolean).join(" ");
}
