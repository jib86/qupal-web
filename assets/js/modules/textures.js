(function initializeTextureModule(namespace) {
const createRandom = () => {
  let seed = 7;

  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
};

// Paper grain: a tile of dark pixels whose alpha reproduces the former
// multiply-blended overlay (opacity .16) without a costly blend mode.
const createGrain = (size, mean, deviation, min, max, strength) => {
  const random = createRandom();
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext('2d');
  const image = context.createImageData(size, size);

  for (let index = 0; index < size * size; index += 1) {
    const u = random() || 1e-9;
    const v = random();
    const gaussian = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    const value = Math.max(min, Math.min(max, mean + gaussian * deviation));
    const pixel = index * 4;

    image.data[pixel] = 0;
    image.data[pixel + 1] = 0;
    image.data[pixel + 2] = 0;
    image.data[pixel + 3] = Math.round(strength * (255 - value));
  }

  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
};

namespace.initializeTextures = () => {
  try {
    document.documentElement.style.setProperty('--grain', `url(${createGrain(128, 238, 14, 200, 255, 0.16)})`);
  } catch {
    // The texture is decorative; the site remains fully usable without it.
  }
};
}(window.QuPAL = window.QuPAL || {}));
