export const units = [];

export function unitById(id) {
  if (id == null) return undefined;
  return units.find((unit) => unit.id === Number(id));
}
