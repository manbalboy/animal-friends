const fs = require('fs');
const path = require('path');

const animalsPath = path.join(__dirname, '../src/data/animals.json');
const animalsJson = JSON.parse(fs.readFileSync(animalsPath, 'utf8'));
const videosDir = path.join(__dirname, '../동영상');
const targetFile = path.join(__dirname, '../src/data/videoAssets.ts');

const animalNameMap = {};
animalsJson.forEach(a => {
  animalNameMap[a.name] = a.id;
});

const animalVideos = {};

if (fs.existsSync(videosDir)) {
  const folders = fs.readdirSync(videosDir);
  for (const folder of folders) {
    const animalId = animalNameMap[folder];
    if (animalId) {
      const folderPath = path.join(videosDir, folder);
      if (fs.statSync(folderPath).isDirectory()) {
        const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.mp4'));
        if (files.length > 0) {
          animalVideos[animalId] = files.map(f => `require('../../동영상/${folder}/${f}')`);
        }
      }
    }
  }
}

let content = `// Auto-generated mapping of local video assets\n`;
content += `export const animalVideos: Record<string, any[]> = {\n`;

for (const [id, reqs] of Object.entries(animalVideos)) {
  content += `  ${id}: [\n`;
  for (const req of reqs) {
    content += `    ${req},\n`;
  }
  content += `  ],\n`;
}

content += `};\n`;

fs.writeFileSync(targetFile, content, 'utf8');
console.log('Successfully generated videoAssets.ts');
