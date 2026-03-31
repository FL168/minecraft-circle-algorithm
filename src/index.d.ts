/**
 * minecraft-circle-algorithm
 *
 * Pixel-perfect circle generation using the Bresenham midpoint algorithm.
 * @see https://minecraft-circlegenerator.com/
 */

export interface CircleOptions {
  /** Circle radius in blocks (1–128). Default: 5 */
  radius?: number;
  /** Hollow outline or filled disc. Default: 'hollow' */
  style?: 'hollow' | 'filled';
  /** Line thickness for hollow circles (1–10). Default: 1 */
  thickness?: number;
  /** Circle portion to generate. Default: 'full' */
  shape?: 'full' | 'half' | 'quarter';
  /** Add intermediate corner blocks for smoother curves. Default: false */
  smooth?: boolean;
}

export interface CircleResult {
  /** 2D grid: 0 = empty, 1 = solid block, 2 = smooth block */
  grid: number[][];
  /** List of block positions */
  blocks: Array<{ x: number; y: number }>;
  /** Total block count */
  blockCount: number;
  /** Outline-only block count */
  outlineBlockCount: number;
  /** Filled circle block count */
  fillBlockCount: number;
  /** Grid width/height in blocks */
  diameter: number;
  /** Applied radius */
  radius: number;
  /** Applied style */
  style: 'hollow' | 'filled';
  /** Applied thickness */
  thickness: number;
  /** Applied shape */
  shape: 'full' | 'half' | 'quarter';
  /** Whether smooth mode was applied */
  smooth: boolean;
}

export interface RenderOptions {
  /** Character(s) for solid blocks. Default: '██' */
  block?: string;
  /** Character(s) for smooth blocks. Default: '▒▒' */
  smooth?: string;
  /** Character(s) for empty space. Default: '  ' */
  empty?: string;
}

export interface BlockCoordinate {
  x: number;
  y: number;
  z: number;
  type: 'solid' | 'smooth';
}

export interface CoordinateOffset {
  x?: number;
  y?: number;
  z?: number;
}

/**
 * Generate a pixel-perfect circle grid using the Bresenham midpoint algorithm.
 */
export function generateCircle(options?: CircleOptions): CircleResult;

/**
 * Render a circle grid as an ASCII art string.
 */
export function renderAscii(grid: number[][], options?: RenderOptions): string;

/**
 * Get block coordinates for Minecraft world placement.
 */
export function getBlockCoordinates(
  grid: number[][],
  offset?: CoordinateOffset,
  plane?: 'xz' | 'xy'
): BlockCoordinate[];
