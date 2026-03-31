/**
 * Generate Minecraft /setblock commands from a circle.
 *
 * This example shows how to convert circle data into actual
 * Minecraft commands you can paste into chat or a command block.
 *
 * Run: node examples/minecraft-commands.js
 */

const { generateCircle, getBlockCoordinates } = require('../src/index');

// ─── Configuration ──────────────────────────────────────────────────────────

const RADIUS = 5;
const BLOCK_TYPE = 'minecraft:stone_bricks';

// Starting position in your Minecraft world
const ORIGIN = { x: 100, y: 64, z: 200 };

// ─── Generate horizontal circle (floor/platform) ────────────────────────────

console.log(`=== Horizontal Circle Platform (radius ${RADIUS}) ===`);
console.log(`Block: ${BLOCK_TYPE}`);
console.log(`Origin: ${ORIGIN.x}, ${ORIGIN.y}, ${ORIGIN.z}\n`);

const circle = generateCircle({ radius: RADIUS, style: 'hollow' });
const coords = getBlockCoordinates(circle.grid, ORIGIN, 'xz');

console.log(`# ${coords.length} blocks total\n`);

coords.forEach(block => {
  console.log(`/setblock ${block.x} ${block.y} ${block.z} ${BLOCK_TYPE}`);
});

// ─── Generate vertical circle (wall/arch) ────────────────────────────────────

console.log(`\n=== Vertical Circle Wall (radius ${RADIUS}) ===\n`);

const wallCoords = getBlockCoordinates(circle.grid, ORIGIN, 'xy');

wallCoords.forEach(block => {
  console.log(`/setblock ${block.x} ${block.y} ${block.z} ${BLOCK_TYPE}`);
});

// ─── Generate as a single /fill-friendly coordinate list ─────────────────────

console.log('\n=== Coordinate List (for scripts/mods) ===\n');
console.log(JSON.stringify(coords.slice(0, 5), null, 2));
console.log(`... and ${coords.length - 5} more blocks`);
