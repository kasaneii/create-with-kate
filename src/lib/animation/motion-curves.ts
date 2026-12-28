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

// Phase 7B: the source pointer dot fades in and out over about .24s with the
// same ease-out shape in both directions (opacity sampled every ~60ms).
export const pointerFadeDuration = .24;
export const pointerFade = sampled([0, .44, .78, .98, 1]);

export const fragmentTravel = sampled([
  0, .006, .015, .052, .133, .303, .502, .637, .727, .792, .842,
  .88, .911, .935, .954, .969, .98, .989, .994, .998, 1,
]);

// Closed-form overdamped spring (stiffness 180, damping 80, mass 1, at rest)
// from the source's Technology letter component. Three seconds leaves under
// .2% of the longest 620px roll, below Motion's rest distance.
export const lettersSpringDuration = 3;
export const letterSpring = (() => {
  const root = Math.sqrt(80 * 80 - 4 * 180);
  const slow = (-80 + root) / 2, fast = (-80 - root) / 2;
  const at = (time: number) => 1 - (fast * Math.exp(slow * time) - slow * Math.exp(fast * time)) / (fast - slow);
  const end = at(lettersSpringDuration);
  return (progress: number) => progress >= 1 ? 1 : at(progress * lettersSpringDuration) / end;
})();
