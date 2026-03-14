
/**
 * MurmurHash3 mixing function for creating seeds.
 */
export function xmur3(seed: string): () => number {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = h << 13 | h >>> 19
  }
  return () => {
    h = Math.imul(h ^ h >>> 16, 2246822507)
    h = Math.imul(h ^ h >>> 13, 3266489909)
    return (h ^= h >>> 16) >>> 0
  }
}

/**
 * Simple Fast Counter implementation.
 * 
 * Part of the PractRand random number testing suite. Has a 128-bit state.
 */
export function sfc32(a: number, b: number, c: number, d: number): () => number {
  return () => {
    a >>>= 0
    b >>>= 0
    c >>>= 0
    d >>>= 0 
    let t = (a + b) | 0
    a = b ^ b >>> 9
    b = c + (c << 3) | 0
    c = (c << 21 | c >>> 11)
    d = d + 1 | 0
    t = t + d | 0
    c = c + t | 0
    return (t >>> 0) / 4294967296
  }
}

/**
 * Generates a function that returns a random integer between [min, max) from a seeded PRNG function.
 */
export function rangedInteger(seed: string, min: number, max: number): () => number {
  const mix = xmur3(`${seed}`)
  const prng = sfc32(mix(), mix(), mix(), mix())
  return () => Math.floor(prng() * (max - min) + min)
}

/**
 * Returns a random integer between [min, max) from a seed.
 */
export function rangedIntegerOnce(seed: string, min: number, max: number): number {
  return rangedInteger(seed, min, max)()
}

/**
 * Generates a function that returns a random array index from a seed and an array.
 */
export function pickArrayIdxFn(seed: string, arr: Array<any>): () => number {
  return rangedInteger(seed, 0, arr.length)
}

/**
 * Returns a random array index from a seed.
 */
export function pickArrayIdx(seed: string, arr: Array<any>) {
  return rangedInteger(seed, 0, arr.length)()
}

/**
 * Returns a random array item from a seed.
 */
export function pickArray<T = any>(seed: string, arr: Array<T>) {
  return arr[rangedInteger(seed, 0, arr.length)()]
}
