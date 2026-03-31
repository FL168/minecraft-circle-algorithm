# Minecraft Circle Generator Algorithm

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![npm version](https://img.shields.io/npm/v/minecraft-circle-algorithm.svg)](https://www.npmjs.com/package/minecraft-circle-algorithm)

Pixel-perfect circle generation using the **Bresenham midpoint algorithm**, optimized for [Minecraft](https://www.minecraft.net/) and other block-based games. Generate hollow or filled circles, control thickness, create half/quarter arcs, and export block coordinates — all with zero dependencies.

## 🔗 Online Tool

Want a visual, interactive version? Try the full-featured generator with real-time preview, PNG export, and shareable links:

**👉 [Minecraft Circle Generator](https://minecraft-circlegenerator.com/)** — Free online pixel circle maker

## Features

- **Bresenham Midpoint Algorithm** — The same method used in professional computer graphics, producing geometrically accurate pixel circles
- **Hollow & Filled** — Generate outlines for walls/towers or solid discs for platforms/floors
- **Adjustable Thickness** — Set wall thickness from 1–10 blocks for hollow circles
- **Half & Quarter Circles** — Perfect for arches, domed roofs, and decorative elements
- **Smooth Mode** — Adds intermediate corner blocks to reduce the staircase effect
- **Minecraft Commands** — Export block coordinates as `/setblock` commands
- **Zero Dependencies** — Lightweight, works in Node.js and browsers
- **TypeScript Support** — Full type definitions included

## Installation

```bash
npm install minecraft-circle-algorithm
```

Or simply copy `src/index.js` into your project.

## Quick Start

```javascript
const { generateCircle, renderAscii } = require('minecraft-circle-algorithm');

// Generate a hollow circle with radius 7
const circle = generateCircle({ radius: 7 });

// Print it in your terminal
console.log(renderAscii(circle.grid));

// Check block counts
console.log(`Outline: ${circle.outlineBlockCount} blocks`);
console.log(`Filled:  ${circle.fillBlockCount} blocks`);
```

**Output:**

```
            ████████████
        ████            ████
      ██                    ██
    ██                        ██
  ██                            ██
  ██                            ██
██                                ██
██                                ██
██                                ██
  ██                            ██
  ██                            ██
    ██                        ██
      ██                    ██
        ████            ████
            ████████████
```

## API

### `generateCircle(options?)`

Generate a circle and return the grid data.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `radius` | `number` | `5` | Circle radius in blocks (1–128) |
| `style` | `'hollow' \| 'filled'` | `'hollow'` | Outline or filled disc |
| `thickness` | `number` | `1` | Wall thickness for hollow circles (1–10) |
| `shape` | `'full' \| 'half' \| 'quarter'` | `'full'` | Portion of circle to generate |
| `smooth` | `boolean` | `false` | Add smooth corner blocks |

**Returns** a `CircleResult` object:

```javascript
{
  grid: number[][],        // 2D grid: 0=empty, 1=block, 2=smooth
  blocks: [{x, y}, ...],   // Block positions  
  blockCount: number,       // Total blocks in current shape
  outlineBlockCount: number,// Outline-only count
  fillBlockCount: number,   // Filled circle count
  diameter: number,         // Grid size (2r+1)
  radius: number,           // Applied radius
  style: string,            // Applied style
  thickness: number,        // Applied thickness
  shape: string,            // Applied shape
  smooth: boolean           // Smooth mode status
}
```

### `renderAscii(grid, options?)`

Render a grid as ASCII art.

```javascript
const output = renderAscii(circle.grid, {
  block: '██',   // Solid block character
  smooth: '▒▒',  // Smooth block character
  empty: '  '    // Empty space character
});
```

### `getBlockCoordinates(grid, offset?, plane?)`

Convert grid positions to Minecraft world coordinates.

```javascript
const coords = getBlockCoordinates(circle.grid, 
  { x: 100, y: 64, z: 200 },  // World position
  'xz'                          // 'xz' = horizontal, 'xy' = vertical
);

// Generate /setblock commands
coords.forEach(b => {
  console.log(`/setblock ${b.x} ${b.y} ${b.z} stone_bricks`);
});
```

## Examples

### Filled Circle

```javascript
const filled = generateCircle({ radius: 5, style: 'filled' });
console.log(renderAscii(filled.grid));
// Need 81 blocks for a solid platform
```

### Thick Walls

```javascript
const thick = generateCircle({ radius: 10, thickness: 3 });
// Creates a hollow circle with 3-block thick walls
// Perfect for castle towers
```

### Half Circle (Arch)

```javascript
const arch = generateCircle({ radius: 8, shape: 'half' });
console.log(renderAscii(arch.grid));
// Top half of a circle — ideal for doorway arches
```

### Quarter Circle

```javascript
const quarter = generateCircle({ radius: 6, shape: 'quarter' });
console.log(renderAscii(quarter.grid));
// Top-right quadrant — for corner decorations
```

### Smooth Mode

```javascript
const smooth = generateCircle({ radius: 10, smooth: true });
console.log(renderAscii(smooth.grid));
// ▒▒ blocks indicate where to place stairs/slabs
// for a smoother appearance in Minecraft
```

## How the Algorithm Works

This library uses the **Bresenham midpoint circle algorithm**, a classic computer graphics method that determines which pixels (blocks) best approximate a circle on a discrete grid.

The algorithm works by:

1. Starting at the topmost point of the circle
2. Using a decision variable to choose the next pixel
3. Exploiting 8-fold symmetry — only 1/8 of the circle is calculated, then mirrored

This produces perfectly symmetric circles with **O(r)** time complexity, where `r` is the radius. No trigonometric functions or floating-point math is needed.

For more details on building circles in Minecraft, see the [Minecraft Circle Guide](https://minecraft-circlegenerator.com/).

## Use Cases

- **Minecraft Builds** — Towers, arenas, domes, wells, lighthouses, circular walls
- **Pixel Art** — Generate circle templates for sprite art
- **Game Development** — Block-based or voxel game circle detection
- **Education** — Demonstrate rasterization algorithms

## Running Tests

```bash
npm test
```

## License

MIT © [FL168](https://github.com/FL168)

---

Built with ❤️ for the Minecraft community. For the full interactive experience, visit **[minecraft-circlegenerator.com](https://minecraft-circlegenerator.com/)**.
