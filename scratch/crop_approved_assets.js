const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const userUploadsDir = 'C:/Users/sana4/.gemini/antigravity/brain/b84bbe9e-6ad0-4b69-9835-58135090f8f3/.user_uploaded';

async function crop(srcFile, destPath, { left, top, width, height }) {
  const fullSrc = path.join(userUploadsDir, srcFile);
  const fullDest = path.resolve(destPath);
  fs.mkdirSync(path.dirname(fullDest), { recursive: true });
  await sharp(fullSrc)
    .extract({ left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) })
    .webp({ quality: 92 })
    .toFile(fullDest);
  console.log(`Saved ${destPath}`);
}

async function run() {
  // 1. Clean USA Statue of Liberty skyline (tight interior crop with zero card border)
  await crop('media_1795970100824_c20465a4.jpg', 'public/images/hero/usa-statue.webp', { left: 652, top: 162, width: 134, height: 110 });
  await crop('media_1795970100824_c20465a4.jpg', 'public/images/destinations/photos/usa.webp', { left: 652, top: 162, width: 134, height: 110 });

  // Crisp Big Ben & Sydney Opera House from clean region landmarks (zero border)
  await crop('media_1795970100807_f00e3d49.jpg', 'public/images/hero/uk-bigben.webp', { left: 40, top: 226, width: 206, height: 130 });
  const canadaInput = fs.readFileSync('public/images/destinations/photos/canada.webp');
  await sharp(canadaInput)
    .resize({ width: 720 })
    .webp({ quality: 86 })
    .toFile('public/images/hero/canada-cntower.webp');
  // Optimize oversized 5.1MB canada.webp down cleanly too
  await sharp(canadaInput)
    .resize({ width: 1000 })
    .webp({ quality: 85 })
    .toFile('public/images/destinations/photos/canada.tmp.webp');
  fs.renameSync('public/images/destinations/photos/canada.tmp.webp', 'public/images/destinations/photos/canada.webp');
  console.log('Optimized canada.webp and canada-cntower.webp');

  await crop('media_1795970100807_f00e3d49.jpg', 'public/images/hero/australia-sydney.webp', { left: 775, top: 226, width: 206, height: 130 });

  // Clean hero background using existing airport departure lounge window image (blurred/darkened smoothly in UI)
  await sharp('public/images/services/visit-visas.webp')
    .resize({ width: 1400 })
    .blur(4)
    .webp({ quality: 85 })
    .toFile('public/images/hero/hero-bg.webp');
  console.log('Saved clean hero-bg.webp');

  // 2. Section 3 What We Offer (media_1795970100841_4dde8b4d.jpg - 1024x576)
  // Upper photo band ONLY (y: 204..324, completely above wave & icons!)
  await crop('media_1795970100841_4dde8b4d.jpg', 'public/images/services/offer-study.webp', { left: 28, top: 204, width: 358, height: 120 });
  await crop('media_1795970100841_4dde8b4d.jpg', 'public/images/services/offer-work.webp', { left: 402, top: 204, width: 132, height: 116 });
  await crop('media_1795970100841_4dde8b4d.jpg', 'public/images/services/offer-migrate.webp', { left: 550, top: 204, width: 132, height: 116 });
  await crop('media_1795970100841_4dde8b4d.jpg', 'public/images/services/offer-visit.webp', { left: 698, top: 204, width: 132, height: 116 });
  await crop('media_1795970100841_4dde8b4d.jpg', 'public/images/services/offer-business.webp', { left: 846, top: 204, width: 132, height: 116 });

  // 3. Section 5 Our Process (media_1795970100817_f4b7ad26.jpg - 1024x576)
  // Upper photo band ONLY (y: 218..314, completely above number pill!)
  await crop('media_1795970100817_f4b7ad26.jpg', 'public/images/process/step1-consultation.webp', { left: 46, top: 218, width: 152, height: 96 });
  await crop('media_1795970100817_f4b7ad26.jpg', 'public/images/process/step2-checklist.webp', { left: 249, top: 218, width: 152, height: 96 });
  await crop('media_1795970100817_f4b7ad26.jpg', 'public/images/process/step3-documents.webp', { left: 441, top: 218, width: 152, height: 96 });
  await crop('media_1795970100817_f4b7ad26.jpg', 'public/images/process/step4-passport.webp', { left: 633, top: 218, width: 152, height: 96 });
  await crop('media_1795970100817_f4b7ad26.jpg', 'public/images/process/step5-plane.webp', { left: 827, top: 218, width: 152, height: 96 });

  // 4. Section 8 Destinations (media_1795970100807_f00e3d49.jpg - 1024x576)
  // Upper landmark photo band ONLY (y: 222..358, completely above flag & country label!)
  await crop('media_1795970100807_f00e3d49.jpg', 'public/images/destinations/region-europe.webp', { left: 34, top: 222, width: 218, height: 136 });
  await crop('media_1795970100807_f00e3d49.jpg', 'public/images/destinations/region-gulf.webp', { left: 279, top: 222, width: 218, height: 136 });
  await crop('media_1795970100807_f00e3d49.jpg', 'public/images/destinations/region-asia.webp', { left: 524, top: 222, width: 218, height: 136 });
  await crop('media_1795970100807_f00e3d49.jpg', 'public/images/destinations/region-oceania.webp', { left: 769, top: 222, width: 218, height: 136 });

  console.log('All clean crops finished!');
}

run().catch(console.error);
