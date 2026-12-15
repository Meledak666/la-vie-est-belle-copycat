import { mkdirSync, writeFileSync } from "node:fs";
const grams = [0.9, 0.6, 1.2, 0.6, 0.3, 0.9, 0.6, 0.3, 0.6, 24.0];
const total = grams.reduce((a, b) => a + b, 0);
if (Math.abs(total - 30) > 1e-9) throw new Error("total");
const text = `La Vie Est Belle-inspired perfume, 30g bottle (20% oils; original blend from public notes)
Top: pear fragrance oil 0.9g, blackcurrant fragrance oil 0.6g
Heart: iris fragrance oil 1.2g, jasmine absolute 10% 0.6g, orange blossom (neroli) oil 0.3g
Base: praline fragrance oil 0.9g, vanilla absolute 10% 0.6g, patchouli oil 0.3g, tonka absolute 10% 0.6g
Perfumer's alcohol 24.0g (total 30.0g)
1. On a 0.1g scale, weigh base, then heart, then top oils into a clean glass bottle; swirl.
2. Add the alcohol away from flames, cap, and shake 30 seconds.
3. Macerate in a dark cupboard 2-4 weeks, shaking daily the first week; rest 48 hours, then spray.
Patch test: dab a little inside your elbow, wait 24 hours, and do not wear it if skin reddens or itches.`;
if (text.length < 1 || text.length > 800) throw new Error("gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
