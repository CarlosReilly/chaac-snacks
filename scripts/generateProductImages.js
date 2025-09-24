import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

// Create images directory if it doesn't exist
const imagesDir = join('client', 'public', 'assets', 'images', 'products');
if (!existsSync(imagesDir)) {
  mkdirSync(imagesDir, { recursive: true });
}

// Function to create a more realistic SVG image
function createRealisticImage(name, filename, primaryColor, secondaryColor) {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="400" height="400" viewBox="0 0 400 400">
  <!-- Background with subtle texture -->
  <defs>
    <pattern id="texture" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#ffffff" fill-opacity="0.1"/>
    </pattern>
  </defs>
  
  <!-- Main background -->
  <rect width="400" height="400" fill="${primaryColor}" />
  <rect width="400" height="400" fill="url(#texture)" />
  
  <!-- Product representation -->
  <g transform="translate(200, 180)">
    <!-- Main product shape -->
    <ellipse rx="120" ry="80" fill="${secondaryColor}" fill-opacity="0.9" />
    
    <!-- Details -->
    <path d="M-80 0 Q-40 -30 0 0 Q40 30 80 0" stroke="#5d4037" stroke-width="6" fill="none" stroke-linecap="round" />
    
    <!-- Texture details -->
    <circle cx="-40" cy="-20" r="10" fill="#5d4037" fill-opacity="0.3" />
    <circle cx="30" cy="-15" r="8" fill="#5d4037" fill-opacity="0.3" />
    <circle cx="0" cy="20" r="12" fill="#5d4037" fill-opacity="0.3" />
    
    <!-- Highlights -->
    <ellipse cx="-60" cy="-30" rx="15" ry="8" fill="#ffffff" fill-opacity="0.4" />
    <ellipse cx="50" cy="-20" rx="12" ry="6" fill="#ffffff" fill-opacity="0.4" />
  </g>
  
  <!-- Product name -->
  <text x="200" y="340" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" fill="#3e2723" font-weight="bold">${name}</text>
  <text x="200" y="370" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="#4e342e">Deshidratado Premium</text>
  
  <!-- Quality badge -->
  <circle cx="350" cy="50" r="30" fill="#4caf50" />
  <text x="350" y="56" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" fill="#ffffff" font-weight="bold">100%</text>
  <text x="350" y="70" font-family="Arial, sans-serif" font-size="10" text-anchor="middle" fill="#ffffff">Natural</text>
</svg>`;

  const filePath = join(imagesDir, filename);
  writeFileSync(filePath, svgContent);
  console.log(`Created ${filename}`);
}

// Generate images for each product
createRealisticImage("Patitas de Pollo", "patitas-pollo.jpg", "#f9caca", "#e57373");
createRealisticImage("Molleja de Pollo", "molleja-pollo.jpg", "#ffecb3", "#ffb74d");
createRealisticImage("Hígado de Pollo", "higado-pollo.jpg", "#c8e6c9", "#81c784");

console.log("All product images generated successfully!");