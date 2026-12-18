import { gsap } from "@/lib/animation/gsap";

// Vertical RGB samples at 2% intervals through the source's moving color band.
const precision = 8;
const band = [
  0x171717, 0x171819, 0x17191c, 0x171b22, 0x181e2c, 0x18233b, 0x18294f,
  0x193167, 0x1c3c82, 0x254d9d, 0x3563b4, 0x4a7bc3, 0x6293c7, 0x7ca9c2,
  0x96bdb6, 0xadcea9, 0xc1dd9d, 0xd1e993, 0xddf28c, 0xe6f887, 0xebfc84,
  0xedfe83, 0xeeff82, 0xefff82,
];

// Reuse only the immutable texture across Strict Mode setup and route returns.
let grainImage: string | undefined;

function createGrain() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 400;
  const ctx = tile.getContext("2d");
  if (!ctx) return;
  const noise = ctx.createImageData(400, 400);
  // Fit the sampled transparency and contrast with an independent noise distribution.
  const alpha = Uint8ClampedArray.from({ length: 256 }, (_, value) => {
    const remaining = Math.min(1, (255 - value) / (255 * .617));
    return 255 * (1 - remaining ** 1.75);
  });
  let seed = 51;
  for (let i = 3; i < noise.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    noise.data[i] = alpha[seed >>> 24]!;
  }
  ctx.putImageData(noise, 0, 0);
  return "url(" + tile.toDataURL() + ")";
}

export function mountHeroField(canvas: HTMLCanvasElement, grain: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  grainImage ??= createGrain();
  if (grainImage) grain.style.backgroundImage = grainImage;
  const ramp = document.createElement("canvas");
  ramp.width = 1;
  const palette = ramp.getContext("2d", { willReadFrequently: true });
  if (!palette) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cycle = { angle: 0 };
  let visible = false;
  let aspect = 1;
  let pixels: ImageData;
  let surface: Uint32Array;
  let colors: Uint32Array;
  let offsets: Uint32Array;

  const draw = () => {
    const { width, height } = canvas;
    // Use the same representative crest for the static and post-entry states.
    const angle = motion.matches ? 0 : cycle.angle - 2.3;
    const phase = 3.9 - 1.66 * aspect + angle - .25 * Math.sin(angle);
    const frequency = aspect * (aspect < 1 ? 2.9 : 3.45);
    const amplitude = aspect < 1 ? .095 : .086;
    for (let x = 0; x < width; x++) {
      const wave = Math.sin(phase + x * frequency / width);
      offsets[x] = Math.round(precision * height * (1 - amplitude * wave));
    }
    // Write contiguous rows instead of striding through the buffer by column.
    for (let y = 0, index = 0; y < height; y++) {
      const row = y * precision;
      for (let x = 0; x < width; x++) {
        surface[index++] = colors[row + offsets[x]!]!;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  };

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    aspect = clientWidth / clientHeight;
    // Smooth color only. Fine grain is a separate layer at native CSS resolution.
    const density = Math.min(devicePixelRatio / 3, 640 / clientWidth, 400 / clientHeight);
    canvas.width = Math.max(1, Math.round(clientWidth * density));
    canvas.height = Math.max(1, Math.round(clientHeight * density));
    pixels = ctx.createImageData(canvas.width, canvas.height);
    offsets = new Uint32Array(canvas.width);
    surface = new Uint32Array(pixels.data.buffer);
    ramp.height = canvas.height * 3 * precision;
    const gradient = palette.createLinearGradient(0, 0, 0, ramp.height);
    band.forEach((rgb, i) => gradient.addColorStop((1.375 + .02 * i) / 3, "#" + rgb.toString(16)));
    palette.fillStyle = gradient;
    palette.fillRect(0, 0, 1, ramp.height);
    colors = new Uint32Array(palette.getImageData(0, 0, 1, ramp.height).data.buffer);
    draw();
  };
  resize();

  // This tween shares the app's GSAP clock. Never drive the field with its own RAF.
  const wave = gsap.to(cycle, {
    angle: 2 * Math.PI, duration: 9, repeat: -1, ease: "none", paused: true,
    onUpdate: draw, id: "hero-field",
  });
  const sync = () => {
    const active = visible && !document.hidden && !motion.matches;
    wave.paused(!active);
    if (motion.matches) {
      wave.progress(0, true);
      draw();
    }
    canvas.dataset.state = active ? "running" : "static";
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting && entry.intersectionRatio > 0;
    sync();
  }, { threshold: [0, .001] });
  const size = new ResizeObserver(resize);
  observer.observe(canvas);
  size.observe(canvas);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    observer.disconnect();
    size.disconnect();
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    wave.kill();
    grain.style.removeProperty("background-image");
    delete canvas.dataset.state;
  };
}
