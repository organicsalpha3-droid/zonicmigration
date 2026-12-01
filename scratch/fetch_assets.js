const fs = require('fs');
const path = require('path');

const ASSETS = [
  {
    title: 'File:Statue of Liberty 7.jpg',
    dest: 'public/images/destinations/photos/usa.webp'
  },
  {
    title: 'File:Toronto Skyline from Islands 2017.jpg',
    dest: 'public/images/destinations/photos/canada.webp'
  },
  {
    title: 'File:Graduation cap, diploma and books.jpg',
    dest: 'public/images/services/study-abroad-featured.webp'
  },
  {
    title: 'File:Construction worker in safety helmet.jpg',
    dest: 'public/images/services/work-pr-worker.webp'
  },
  {
    title: 'File:Happy family looking at an airplane.jpg',
    dest: 'public/images/services/migrate-family.webp'
  },
  {
    title: 'File:Traveler in Europe with backpack.jpg',
    dest: 'public/images/services/visit-traveler.webp'
  },
  {
    title: 'File:Modern corporate glass skyscrapers.jpg',
    dest: 'public/images/services/business-towers.webp'
  },
  {
    title: 'File:Airplane wing over clouds at sunset.jpg',
    dest: 'public/images/cta/airplane-sunset-clouds.webp'
  }
];

async function getUrl(title) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
  const res = await fetch(api, { headers: { 'User-Agent': 'ZonicBot/1.0' } });
  const data = await res.json();
  const pages = data.query?.pages;
  if (!pages) return null;
  const page = Object.values(pages)[0];
  return page?.imageinfo?.[0]?.url || null;
}

async function searchFirst(query) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&format=json`;
  const res = await fetch(api, { headers: { 'User-Agent': 'ZonicBot/1.0' } });
  const data = await res.json();
  const first = data.query?.search?.[0];
  if (!first) return null;
  return getUrl(first.title);
}

async function download(url, destPath) {
  const fullPath = path.resolve(destPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buffer = await res.arrayBuffer();
  fs.writeFileSync(fullPath, Buffer.from(buffer));
  console.log(`Saved ${destPath} (${buffer.byteLength} bytes)`);
}

async function run() {
  const queries = [
    { q: 'Statue of Liberty New York harbor', dest: 'public/images/destinations/photos/usa.webp' },
    { q: 'Toronto skyline CN Tower Ontario', dest: 'public/images/destinations/photos/canada.webp' },
    { q: 'Passport toy airplane map travel', dest: 'public/images/about/passport-airplane-map.webp' },
    { q: 'Tourist woman backpack airport looking plane', dest: 'public/images/why-choose/woman-traveler-airport.webp' },
    { q: 'Graduation cap books university', dest: 'public/images/services/study-abroad-featured.webp' },
    { q: 'Engineer construction helmet city skyline', dest: 'public/images/services/work-pr-worker.webp' },
    { q: 'Family watching airplane sky', dest: 'public/images/services/migrate-family.webp' },
    { q: 'Traveler backpack tourist historic city street', dest: 'public/images/services/visit-traveler.webp' },
    { q: 'Modern glass skyscrapers upward financial district', dest: 'public/images/services/business-towers.webp' },
    { q: 'Sunset clouds airplane wing horizon', dest: 'public/images/cta/airplane-sunset-clouds.webp' },
    { q: 'Consultation business meeting interview professional', dest: 'public/images/process/step1-consultation.webp' },
    { q: 'Clipboard checklist questionnaire documents pen', dest: 'public/images/process/step2-checklist.webp' },
    { q: 'Stack of paper documents legal files folders', dest: 'public/images/process/step3-documents.webp' },
    { q: 'Passport booklet airline boarding pass papers', dest: 'public/images/process/step4-passport.webp' },
    { q: 'Commercial passenger jet airplane flying in blue sky', dest: 'public/images/process/step5-plane.webp' }
  ];

  for (const item of queries) {
    try {
      console.log(`Searching for: ${item.q}...`);
      const url = await searchFirst(item.q);
      if (url) {
        console.log(`Downloading: ${url}`);
        await download(url, item.dest);
      } else {
        console.warn(`No result for ${item.q}`);
      }
    } catch (e) {
      console.error(`Failed ${item.q}:`, e.message);
    }
  }
}

run();
