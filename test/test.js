/**
 * Basic tests for minecraft-circle-algorithm
 *
 * Run: npm test
 */

const { generateCircle, renderAscii, getBlockCoordinates } = require('../src/index');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
    console.log(`  ✓ ${message}`);
  } else {
    failed++;
    console.log(`  ✗ ${message}`);
  }
}

// ─── Test: Basic circle generation ──────────────────────────────────────────

console.log('\n● Basic circle generation');

const c1 = generateCircle({ radius: 5 });
assert(c1.diameter === 11, 'Diameter is 2r+1');
assert(c1.grid.length === 11, 'Grid height matches diameter');
assert(c1.grid[0].length === 11, 'Grid width matches diameter');
assert(c1.blockCount > 0, 'Block count is positive');
assert(c1.radius === 5, 'Radius is stored correctly');
assert(c1.style === 'hollow', 'Default style is hollow');

// ─── Test: Filled vs hollow ─────────────────────────────────────────────────

console.log('\n● Filled vs hollow');

const hollow = generateCircle({ radius: 5, style: 'hollow' });
const filled = generateCircle({ radius: 5, style: 'filled' });
assert(filled.blockCount > hollow.blockCount, 'Filled has more blocks than hollow');

// ─── Test: Thickness ────────────────────────────────────────────────────────

console.log('\n● Thickness');

const thin = generateCircle({ radius: 10, thickness: 1 });
const thick = generateCircle({ radius: 10, thickness: 3 });
assert(thick.blockCount > thin.blockCount, 'Thicker circle has more blocks');

// ─── Test: Shape masks ──────────────────────────────────────────────────────

console.log('\n● Shape masks');

const full = generateCircle({ radius: 5 });
const half = generateCircle({ radius: 5, shape: 'half' });
const quarter = generateCircle({ radius: 5, shape: 'quarter' });

assert(half.grid.length < full.grid.length, 'Half circle has fewer rows');
assert(quarter.grid.length < full.grid.length, 'Quarter circle has fewer rows');
assert(quarter.grid[0].length < full.grid[0].length, 'Quarter circle has fewer columns');
assert(half.blockCount < full.blockCount, 'Half has fewer blocks than full');
assert(quarter.blockCount < half.blockCount, 'Quarter has fewer blocks than half');

// ─── Test: Smooth mode ──────────────────────────────────────────────────────

console.log('\n● Smooth mode');

const normal = generateCircle({ radius: 8 });
const smooth = generateCircle({ radius: 8, smooth: true });
assert(smooth.blockCount >= normal.blockCount, 'Smooth has same or more blocks');

const hasSmoothBlocks = smooth.grid.some(row => row.some(cell => cell === 2));
assert(hasSmoothBlocks, 'Smooth grid contains value-2 cells');

// ─── Test: Input validation ─────────────────────────────────────────────────

console.log('\n● Input validation');

const clamped = generateCircle({ radius: 999 });
assert(clamped.radius === 128, 'Radius clamped to max 128');

const clampedMin = generateCircle({ radius: -5 });
assert(clampedMin.radius === 1, 'Radius clamped to min 1');

// ─── Test: ASCII rendering ──────────────────────────────────────────────────

console.log('\n● ASCII rendering');

const ascii = renderAscii(generateCircle({ radius: 3 }).grid);
assert(typeof ascii === 'string', 'renderAscii returns a string');
assert(ascii.includes('██'), 'Output contains block characters');

// ─── Test: Block coordinates ────────────────────────────────────────────────

console.log('\n● Block coordinates');

const coordCircle = generateCircle({ radius: 3 });
const coords = getBlockCoordinates(coordCircle.grid, { x: 10, y: 64, z: 20 });
assert(coords.length === coordCircle.blockCount, 'Coordinate count matches block count');
assert(coords[0].x >= 10, 'X offset applied');
assert(coords[0].y === 64, 'Y offset applied (xz plane)');
assert(coords[0].z >= 20, 'Z offset applied');

const wallCoords = getBlockCoordinates(coordCircle.grid, { x: 0, y: 0, z: 0 }, 'xy');
assert(wallCoords.some(b => b.y > 0), 'XY plane has vertical spread');
assert(wallCoords.every(b => b.z === 0), 'XY plane keeps Z constant');

// ─── Test: Symmetry ─────────────────────────────────────────────────────────

console.log('\n● Circle symmetry');

const symCircle = generateCircle({ radius: 10 });
const g = symCircle.grid;
const d = symCircle.diameter;

let isSymmetricH = true;
let isSymmetricV = true;

for (let y = 0; y < d; y++) {
  for (let x = 0; x < d; x++) {
    if (g[y][x] !== g[y][d - 1 - x]) isSymmetricH = false;
    if (g[y][x] !== g[d - 1 - y][x]) isSymmetricV = false;
  }
}

assert(isSymmetricH, 'Circle is horizontally symmetric');
assert(isSymmetricV, 'Circle is vertically symmetric');

// ─── Results ────────────────────────────────────────────────────────────────

console.log(`\n─────────────────────────────`);
console.log(`Results: ${passed} passed, ${failed} failed`);
console.log(`─────────────────────────────\n`);

process.exit(failed > 0 ? 1 : 0);
