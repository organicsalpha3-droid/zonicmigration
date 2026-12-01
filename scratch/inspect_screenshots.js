const sharp = require('sharp');
const path = require('path');

const userUploadsDir = 'C:/Users/sana4/.gemini/antigravity/brain/b84bbe9e-6ad0-4b69-9835-58135090f8f3/.user_uploaded';

const files = [
  'media_1795970100824_c20465a4.jpg', // Hero
  'media_1795970100775_2c863f83.jpg', // About
  'media_1795970100841_4dde8b4d.jpg', // What We Offer
  'media_1795970100762_09a951ee.jpg', // Why Choose
  'media_1795970100817_f4b7ad26.jpg', // Our Process
  'media_1795970100783_86c0f996.jpg', // Global Presence
  'media_1795970100818_11f7ec65.jpg', // Testimonials
  'media_1795970100807_f00e3d49.jpg', // Destinations
  'media_1795970100813_47ec4628.jpg', // CTA Banner
  'media_1795970100771_bf7e914f.jpg'  // Footer
];

async function inspect() {
  for (const f of files) {
    const fullPath = path.join(userUploadsDir, f);
    const meta = await sharp(fullPath).metadata();
    console.log(`${f}: ${meta.width}x${meta.height}`);
  }
}

inspect();
