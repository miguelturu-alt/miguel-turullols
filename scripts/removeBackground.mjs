import sharp from 'sharp';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

async function removeWhiteBackground(inputPath, outputPath) {
  const image = sharp(inputPath).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const pixels = new Uint8Array(data);

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    // Distance from pure white in RGB space
    const distFromWhite = Math.sqrt((255 - r) ** 2 + (255 - g) ** 2 + (255 - b) ** 2);

    if (distFromWhite < 60) {
      // Soft edge: fade out near-white pixels
      const alpha = Math.round((distFromWhite / 60) * 255);
      pixels[i + 3] = alpha;
    }
    // Else: fully opaque (pixels[i+3] already = 255 from ensureAlpha)
  }

  await sharp(Buffer.from(pixels.buffer), {
    raw: { width, height, channels: 4 },
  })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  console.log(`✓ ${outputPath}`);
}

await removeWhiteBackground(
  resolve(root, 'public/images/nordicTempleMarker.jpg'),
  resolve(root, 'public/images/nordicTempleMarker.png')
);

await removeWhiteBackground(
  resolve(root, 'public/images/greekTempleMarker.jpg'),
  resolve(root, 'public/images/greekTempleMarker.png')
);

await removeWhiteBackground(
  resolve(root, 'public/images/greekBoat.jpg'),
  resolve(root, 'public/images/greekBoat.png')
);

await removeWhiteBackground(
  resolve(root, 'public/images/nordicBoat.jpg'),
  resolve(root, 'public/images/nordicBoat.png')
);

console.log('Done.');
