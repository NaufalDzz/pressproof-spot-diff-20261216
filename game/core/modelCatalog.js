import { BENCH_TIERS, MODELS_PER_TIER, TOTAL_MODELS, TOTAL_SLIPS } from './benchTiers.js';
import { SLIP_KINDS } from '../rules/slipKinds.js';
import { planModelSlips } from '../rules/slipPlanner.js';
import { WORLD_ARCHETYPES } from '../worlds/worldRegistry.js';

let cached = null;

export function getModelCatalog() {
  if (cached) return cached;
  const models = [];
  const kindTotals = Object.fromEntries(SLIP_KINDS.map((k) => [k.id, 0]));
  let num = 1;
  for (const tier of BENCH_TIERS) {
    for (let slot = 0; slot < MODELS_PER_TIER; slot += 1) {
      const world = WORLD_ARCHETYPES[slot % WORLD_ARCHETYPES.length];
      const edIdx = (tier.id - 1) * 2 + Math.floor(slot / WORLD_ARCHETYPES.length);
      const plan = planModelSlips({ modelNumber: num, world, tier, editionIndex: edIdx });
      for (const slip of plan.slips) kindTotals[slip.kind] += 1;
      models.push({
        number: num,
        id: `m-${num}`,
        world,
        tier,
        editionIndex: edIdx,
        editionTitle: world.editions[edIdx % world.editions.length],
        displayTitle: world.name,
        culpritId: plan.culpritId,
        slips: plan.slips,
        totalSlips: plan.slips.length,
      });
      num += 1;
    }
  }
  const worldSummaries = WORLD_ARCHETYPES.map((world) => {
    const list = models.filter((m) => m.world.id === world.id);
    return { world, models: list, modelCount: list.length, slipCount: list.reduce((a, m) => a + m.totalSlips, 0) };
  });
  cached = {
    models,
    totalModels: TOTAL_MODELS,
    totalSlips: TOTAL_SLIPS,
    kindTotals,
    worldSummaries,
    getByNumber: (n) => models[Math.max(0, Math.min(models.length - 1, n - 1))],
  };
  return cached;
}
