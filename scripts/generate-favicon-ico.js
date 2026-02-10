// Script to generate favicon.ico from PNG files
// Created: 2024-12-03
// Purpose: Convert PNG favicons to .ico format

const toIco = require('to-ico');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

async function generateFaviconIco() {
  console.log('Generating favicon.ico...\n');

  try {
    // Read PNG files
    const png16 = fs.readFileSync(path.join(publicDir, 'favicon-16x16.png'));
    const png32 = fs.readFileSync(path.join(publicDir, 'favicon-32x32.png'));

    // Combine 16x16 and 32x32 PNGs into a single .ico file
    const buf = await toIco([png16, png32]);

    fs.writeFileSync(path.join(publicDir, 'favicon.ico'), buf);

    console.log('✅ favicon.ico generated successfully!');

  } catch (error) {
    console.error('❌ Error generating favicon.ico:', error);
    process.exit(1);
  }
}

generateFaviconIco();
