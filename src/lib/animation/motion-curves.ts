// Linearly interpolate equally spaced progress samples from Phase 6 captures.
// Values above 1 preserve the small overshoot visible on the source header.
export function sampled(values: readonly number[]) {
  return (progress: number) => {
    const position = progress * (values.length - 1);
    const index = Math.floor(position);
    const from = values[index]!;
    return from + ((values[index + 1] ?? from) - from) * (position - index);
  };
}

export const menuFade = sampled([
  0, .0805, .2404, .409, .5577, .6777, .7698, .838, .8874, .9225, .9471,
  .9641, .9758, .9838, .9892, .9928, .9952, .9968, .9979, .9986, 1,
]);

export const panelSlide = sampled([
  0, .072, .23, .41, .56, .68, .77, .84, .895, .92, .95,
  .963, .974, .983, .988, .992, .995, .997, .998, .999, 1,
]);

export const menuLinks = sampled([0, .13, .375, .61, .787, .903, .969, 1.001, 1.013, 1.015, 1.012, 1.008, 1.005, 1.003, 1.001, 1]);

export const fragmentTravel = sampled([
  0, .006, .015, .052, .133, .303, .502, .637, .727, .792, .842,
  .88, .911, .935, .954, .969, .98, .989, .994, .998, 1,
]);
