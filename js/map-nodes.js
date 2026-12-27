// 山の道の マスを、下（1年）から 順に ならべる（純粋）。
import { unitsOf, GRADES } from "./units.js";
import { badgeOf } from "./badge.js";

export function mapNodes(profile, subject) {
  const nodes = [];
  for (const grade of GRADES) {
    for (const u of unitsOf(grade, subject))
      nodes.push({
        kind: "unit",
        unit: u,
        grade,
        badge: u.available ? badgeOf(profile.units[u.id]).badge : "soon",
      });
    if (unitsOf(grade, subject).some((u) => u.available))
      nodes.push({
        kind: "gate",
        grade,
        key: `${subject}-${grade}`,
        date: profile.gates[`${subject}-${grade}`] ?? null,
      });
  }
  // 主人公が立つマス：自分の学年より上で、まだ銅になっていない最初の単元
  const open = (n) =>
    n.kind === "unit" && ["none", "tried", "weak"].includes(n.badge);
  let here = nodes.findIndex((n) => open(n) && n.grade >= profile.grade);
  if (here < 0) here = nodes.findIndex(open);
  if (here < 0) here = nodes.length - 1;
  return { nodes, here };
}
