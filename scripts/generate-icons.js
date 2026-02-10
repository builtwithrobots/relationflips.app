// Script to generate PNG icons from SVG favicons
// Created: 2024-12-03
// Purpose: Convert SVG favicons to PNG format for PWA support

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const iconsDir = path.join(publicDir, 'icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

async function generateIcons() {
  console.log('Generating PWA icons from SVG files...\n');

  try {
    // Light mode icons
    console.log('Generating light mode icons...');

    // 192x192
    await sharp(path.join(publicDir, 'favicon.svg'))
      .resize(192, 192)
      .png()
      .toFile(path.join(iconsDir, 'icon-192x192.png'));
    console.log('✓ Generated icon-192x192.png');

    // 512x512
    await sharp(path.join(publicDir, 'favicon.svg'))
      .resize(512, 512)
      .png()
      .toFile(path.join(iconsDir, 'icon-512x512.png'));
    console.log('✓ Generated icon-512x512.png');

    // Apple touch icon (180x180)
    await sharp(path.join(publicDir, 'favicon.svg'))
      .resize(180, 180)
      .png()
      .toFile(path.join(publicDir, 'apple-touch-icon.png'));
    console.log('✓ Generated apple-touch-icon.png');

    // Dark mode icons
    console.log('\nGenerating dark mode icons...');

    // 192x192 dark
    await sharp(path.join(publicDir, 'favicon-dark.svg'))
      .resize(192, 192)
      .png()
      .toFile(path.join(iconsDir, 'icon-192x192-dark.png'));
    console.log('✓ Generated icon-192x192-dark.png');

    // 512x512 dark
    await sharp(path.join(publicDir, 'favicon-dark.svg'))
      .resize(512, 512)
      .png()
      .toFile(path.join(iconsDir, 'icon-512x512-dark.png'));
    console.log('✓ Generated icon-512x512-dark.png');

    // Maskable icon (with padding for Android adaptive icons)
    console.log('\nGenerating maskable icon...');

    // For maskable icons, we need to add padding (safe zone)
    // We'll resize to a smaller size and then extend the canvas
    await sharp(path.join(publicDir, 'favicon.svg'))
      .resize(410, 410) // 80% of 512 (20% padding)
      .extend({
        top: 51,
        bottom: 51,
        left: 51,
        right: 51,
        background: { r: 255, g: 255, b: 255, alpha: 0 } // Transparent background
      })
      .png()
      .toFile(path.join(iconsDir, 'maskable-icon-512x512.png'));
    console.log('✓ Generated maskable-icon-512x512.png');

    // Generate favicon.ico (16x16 and 32x32)
    console.log('\nGenerating favicon.ico...');

    // Note: Sharp doesn't natively support .ico format
    // We'll generate a 32x32 PNG for now, and you can use an online converter
    // or install a separate package for .ico generation
    await sharp(path.join(publicDir, 'favicon.svg'))
      .resize(32, 32)
      .png()
      .toFile(path.join(publicDir, 'favicon-32x32.png'));
    console.log('✓ Generated favicon-32x32.png (use online converter for .ico)');

    await sharp(path.join(publicDir, 'favicon.svg'))
      .resize(16, 16)
      .png()
      .toFile(path.join(publicDir, 'favicon-16x16.png'));
    console.log('✓ Generated favicon-16x16.png (use online converter for .ico)');

    console.log('\n✅ All icons generated successfully!');
    console.log('\nNote: For favicon.ico, you can combine favicon-16x16.png and favicon-32x32.png');
    console.log('      using an online converter like https://favicon.io/favicon-converter/');

  } catch (error) {
    console.error('❌ Error generating icons:', error);
    process.exit(1);
  }
}

generateIcons();
