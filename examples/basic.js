/**
 * Basic usage example for minecraft-circle-algorithm
 *
 * Run: node examples/basic.js
 */

const { generateCircle, renderAscii } = require('../src/index');

// ─── Example 1: Simple hollow circle ────────────────────────────────────────

console.log('=== Hollow Circle (radius 7) ===\n');

const hollow = generateCircle({ radius: 7 });
console.log(renderAscii(hollow.grid));
console.log(`\nBlocks needed: ${hollow.blockCount}`);
console.log(`Diameter: ${hollow.diameter} blocks\n`);

// ─── Example 2: Filled circle ───────────────────────────────────────────────

console.log('=== Filled Circle (radius 5) ===\n');

const filled = generateCircle({ radius: 5, style: 'filled' });
console.log(renderAscii(filled.grid));
console.log(`\nBlocks needed: ${filled.blockCount}\n`);

// ─── Example 3: Thick hollow circle ─────────────────────────────────────────

console.log('=== Thick Circle (radius 8, thickness 3) ===\n');

const thick = generateCircle({ radius: 8, thickness: 3 });
console.log(renderAscii(thick.grid));
console.log(`\nBlocks needed: ${thick.blockCount}\n`);

// ─── Example 4: Half circle ─────────────────────────────────────────────────

console.log('=== Half Circle (radius 6) ===\n');

const half = generateCircle({ radius: 6, shape: 'half' });
console.log(renderAscii(half.grid));
console.log(`\nBlocks needed: ${half.blockCount}\n`);

// ─── Example 5: Quarter circle ──────────────────────────────────────────────

console.log('=== Quarter Circle (radius 6) ===\n');

const quarter = generateCircle({ radius: 6, shape: 'quarter' });
console.log(renderAscii(quarter.grid));
console.log(`\nBlocks needed: ${quarter.blockCount}\n`);

// ─── Example 6: Smooth mode ─────────────────────────────────────────────────

console.log('=== Smooth Circle (radius 8) ===\n');

const smooth = generateCircle({ radius: 8, smooth: true });
console.log(renderAscii(smooth.grid));
console.log(`\nBlocks needed: ${smooth.blockCount}`);
console.log('(▒▒ = smooth/stair blocks)\n');
