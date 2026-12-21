// Turns a card title into a stable anchor id, e.g.
// "Vehicle Damage & Claims" -> "vehicle-damage-claims".
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
