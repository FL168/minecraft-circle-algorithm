/**
 * minecraft-circle-algorithm
 *
 * Pixel-perfect circle generation using the Bresenham midpoint algorithm,
 * optimized for Minecraft and other block-based games.
 *
 * @author FL168
 * @license MIT
 * @see https://minecraft-circlegenerator.com/
 */

/**
 * Generate a pixel-perfect circle grid using the Bresenham midpoint algorithm.
 *
 * @param {Object} options - Circle generation options
 * @param {number} options.radius - Circle radius in blocks (1–128)
 * @param {'hollow'|'filled'} [options.style='hollow'] - Hollow outline or filled disc
 * @param {number} [options.thickness=1] - Line thickness for hollow circles (1–10)
 * @param {'full'|'half'|'quarter'} [options.shape='full'] - Circle portion to generate
 * @param {boolean} [options.smooth=false] - Add intermediate corner blocks for smoother curves
 * @returns {CircleResult} Generated circle data
 *
 * @example
 * const { generateCircle } = require('minecraft-circle-algorithm');
 *
 * const circle = generateCircle({ radius: 10, style: 'hollow' });
 * console.log(`Need ${circle.blockCount} blocks`);
 * console.log(`Grid size: ${circle.diameter}×${circle.diameter}`);
 *
 * // Access the 2D grid (0 = empty, 1 = block)
 * circle.grid.forEach(row => {
 *   console.log(row.map(cell => cell ? '██' : '  ').join(''));
 * });
 */
function generateCircle(options = {}) {
  const {
    radius = 5,
    style = 'hollow',
    thickness = 1,
    shape = 'full',
    smooth = false,
  } = options;

  // Validate inputs
  const r = Math.max(1, Math.min(128, Math.round(radius)));
  const t = Math.max(1, Math.min(10, Math.round(thickness)));
  const diameter = r * 2 + 1;

  // Initialize grid
  const grid = Array.from({ length: diameter }, () =>
    new Array(diameter).fill(0)
  );

  const cx = r;
  const cy = r;

  if (style === 'filled') {
    drawFilledCircle(grid, cx, cy, r);
  } else {
    // Draw hollow circle with thickness
    for (let i = 0; i < t; i++) {
      const currentRadius = r - i;
      if (currentRadius > 0) {
        drawCircleOutline(grid, cx, cy, currentRadius);
      } else if (currentRadius === 0) {
        grid[cy][cx] = 1;
      }
    }
  }

  // Apply smooth mode — add intermediate blocks at corners
  if (smooth) {
    applySmoothMode(grid, diameter);
  }

  // Apply shape mask
  const shapedGrid = applyShapeMask(grid, shape, diameter);

  // Collect block coordinates and count
  const blocks = [];
  let blockCount = 0;

  for (let y = 0; y < shapedGrid.length; y++) {
    for (let x = 0; x < shapedGrid[y].length; x++) {
      if (shapedGrid[y][x]) {
        blockCount++;
        blocks.push({ x, y });
      }
    }
  }

  // Calculate outline vs fill counts
  const outlineGrid = Array.from({ length: diameter }, () =>
    new Array(diameter).fill(0)
  );
  drawCircleOutline(outlineGrid, cx, cy, r);
  const outlineMasked = applyShapeMask(outlineGrid, shape, diameter);
  let outlineCount = 0;
  for (let y = 0; y < outlineMasked.length; y++) {
    for (let x = 0; x < outlineMasked[y].length; x++) {
      if (outlineMasked[y][x]) outlineCount++;
    }
  }

  const filledGrid = Array.from({ length: diameter }, () =>
    new Array(diameter).fill(0)
  );
  drawFilledCircle(filledGrid, cx, cy, r);
  const filledMasked = applyShapeMask(filledGrid, shape, diameter);
  let fillCount = 0;
  for (let y = 0; y < filledMasked.length; y++) {
    for (let x = 0; x < filledMasked[y].length; x++) {
      if (filledMasked[y][x]) fillCount++;
    }
  }

  return {
    grid: shapedGrid,
    blocks,
    blockCount,
    outlineBlockCount: outlineCount,
    fillBlockCount: fillCount,
    diameter,
    radius: r,
    style,
    thickness: t,
    shape,
    smooth,
  };
}

/**
 * Draw a circle outline using the Bresenham midpoint algorithm.
 * @param {number[][]} grid - 2D grid to draw on
 * @param {number} cx - Center X
 * @param {number} cy - Center Y
 * @param {number} r - Radius
 */
function drawCircleOutline(grid, cx, cy, r) {
  let x = r;
  let y = 0;
  let d = 1 - r;

  while (x >= y) {
    // Plot all 8 octants
    setPixel(grid, cx + x, cy + y);
    setPixel(grid, cx - x, cy + y);
    setPixel(grid, cx + x, cy - y);
    setPixel(grid, cx - x, cy - y);
    setPixel(grid, cx + y, cy + x);
    setPixel(grid, cx - y, cy + x);
    setPixel(grid, cx + y, cy - x);
    setPixel(grid, cx - y, cy - x);

    y++;
    if (d < 0) {
      d += 2 * y + 1;
    } else {
      x--;
      d += 2 * (y - x) + 1;
    }
  }
}

/**
 * Draw a filled circle (disc) by scan-line filling.
 * @param {number[][]} grid - 2D grid to draw on
 * @param {number} cx - Center X
 * @param {number} cy - Center Y
 * @param {number} r - Radius
 */
function drawFilledCircle(grid, cx, cy, r) {
  let x = r;
  let y = 0;
  let d = 1 - r;

  while (x >= y) {
    drawHLine(grid, cx - x, cx + x, cy + y);
    drawHLine(grid, cx - x, cx + x, cy - y);
    drawHLine(grid, cx - y, cx + y, cy + x);
    drawHLine(grid, cx - y, cx + y, cy - x);

    y++;
    if (d < 0) {
      d += 2 * y + 1;
    } else {
      x--;
      d += 2 * (y - x) + 1;
    }
  }
}

/**
 * Draw a horizontal line on the grid.
 */
function drawHLine(grid, x1, x2, y) {
  if (y < 0 || y >= grid.length) return;
  for (let x = Math.max(0, x1); x <= Math.min(grid[0].length - 1, x2); x++) {
    grid[y][x] = 1;
  }
}

/**
 * Set a single pixel on the grid (bounds-checked).
 */
function setPixel(grid, x, y) {
  if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) {
    grid[y][x] = 1;
  }
}

/**
 * Add intermediate blocks at "staircase" corners for smoother appearance.
 * Scans for L-shaped gaps and fills them with a smooth block (value = 2).
 * @param {number[][]} grid - 2D grid to modify in place
 * @param {number} size - Grid dimension
 */
function applySmoothMode(grid, size) {
  const smoothGrid = grid.map(row => [...row]);

  for (let y = 0; y < size - 1; y++) {
    for (let x = 0; x < size - 1; x++) {
      // Detect L-shaped corners and fill diagonal
      // Pattern: block at (x,y) and (x+1,y+1) but not (x+1,y) and (x,y+1)
      if (grid[y][x] && grid[y + 1][x + 1] && !grid[y][x + 1] && !grid[y + 1][x]) {
        smoothGrid[y][x + 1] = 2; // smooth block
      }
      if (!grid[y][x] && !grid[y + 1][x + 1] && grid[y][x + 1] && grid[y + 1][x]) {
        smoothGrid[y][x] = 2; // smooth block
      }
    }
  }

  // Copy smooth blocks back to grid
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (smoothGrid[y][x] === 2) {
        grid[y][x] = 2;
      }
    }
  }
}

/**
 * Apply a shape mask (full, half, or quarter) to the grid.
 * @param {number[][]} grid - Source grid
 * @param {'full'|'half'|'quarter'} shape - Shape to apply
 * @param {number} diameter - Grid dimension
 * @returns {number[][]} Masked grid (may be a different size than the input)
 */
function applyShapeMask(grid, shape, diameter) {
  if (shape === 'full') {
    return grid.map(row => [...row]);
  }

  const center = Math.floor(diameter / 2);

  if (shape === 'half') {
    // Top half including center row
    return grid.slice(0, center + 1).map(row => [...row]);
  }

  if (shape === 'quarter') {
    // Top-right quarter including center
    return grid.slice(0, center + 1).map(row => row.slice(center));
  }

  return grid.map(row => [...row]);
}

/**
 * Render a circle grid as an ASCII art string.
 * Useful for terminal visualization and debugging.
 *
 * @param {number[][]} grid - 2D grid from generateCircle
 * @param {Object} [options] - Rendering options
 * @param {string} [options.block='██'] - Character(s) for solid blocks
 * @param {string} [options.smooth='▒▒'] - Character(s) for smooth blocks
 * @param {string} [options.empty='  '] - Character(s) for empty space
 * @returns {string} ASCII representation of the circle
 *
 * @example
 * const circle = generateCircle({ radius: 5 });
 * console.log(renderAscii(circle.grid));
 */
function renderAscii(grid, options = {}) {
  const {
    block = '██',
    smooth = '▒▒',
    empty = '  ',
  } = options;

  return grid
    .map(row =>
      row.map(cell => {
        if (cell === 2) return smooth;
        if (cell === 1) return block;
        return empty;
      }).join('')
    )
    .join('\n');
}

/**
 * Get the block coordinates as a flat list.
 * Useful for Minecraft command generation or integration with other tools.
 *
 * @param {number[][]} grid - 2D grid from generateCircle
 * @param {Object} [offset] - Optional coordinate offset
 * @param {number} [offset.x=0] - X offset
 * @param {number} [offset.y=0] - Y offset (vertical in Minecraft)
 * @param {number} [offset.z=0] - Z offset
 * @param {'xz'|'xy'} [plane='xz'] - Build plane (xz = horizontal, xy = vertical wall)
 * @returns {Array<{x: number, y: number, z: number, type: string}>} Block positions
 *
 * @example
 * const circle = generateCircle({ radius: 3 });
 * const coords = getBlockCoordinates(circle.grid, { x: 100, y: 64, z: 200 });
 * coords.forEach(b => {
 *   console.log(`/setblock ${b.x} ${b.y} ${b.z} stone`);
 * });
 */
function getBlockCoordinates(grid, offset = {}, plane = 'xz') {
  const { x: ox = 0, y: oy = 0, z: oz = 0 } = offset;
  const coords = [];

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col]) {
        const type = grid[row][col] === 2 ? 'smooth' : 'solid';
        if (plane === 'xz') {
          coords.push({ x: ox + col, y: oy, z: oz + row, type });
        } else {
          coords.push({ x: ox + col, y: oy + (grid.length - 1 - row), z: oz, type });
        }
      }
    }
  }

  return coords;
}

// ─── Exports ────────────────────────────────────────────────────────────────

module.exports = {
  generateCircle,
  renderAscii,
  getBlockCoordinates,
};
