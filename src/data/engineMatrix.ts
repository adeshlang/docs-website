/**
 * One small program per feature, run on all four engines on Linux x86-64 with a
 * debug build of AdeshLang main at 5a12151 (1 January 2027).
 *   yes   – printed the expected output
 *   no    – refused with an error
 *   wrong – built and ran, but printed something else
 */
export type Cell = 'yes' | 'no' | 'wrong';
export const ENGINES = ['Interpreter', 'JIT', 'Native', 'WebAssembly'] as const;
export const ENGINE_MATRIX: [string, Cell, Cell, Cell, Cell][] = [
  ["Integers, floats, arithmetic", "yes", "yes", "yes", "yes"],
  ["if / elif / else", "yes", "yes", "yes", "yes"],
  ["while loop", "yes", "yes", "yes", "yes"],
  ["for over a range", "yes", "yes", "yes", "yes"],
  ["break / continue", "yes", "yes", "yes", "no"],
  ["Functions, recursion", "yes", "yes", "yes", "yes"],
  ["Default parameters", "yes", "yes", "yes", "yes"],
  ["Template strings", "yes", "yes", "yes", "yes"],
  ["String methods", "yes", "yes", "yes", "wrong"],
  ["Arrays: index and push", "yes", "yes", "yes", "wrong"],
  ["Array map / filter", "yes", "yes", "yes", "yes"],
  ["Object literals", "yes", "yes", "yes", "yes"],
  ["Structs", "yes", "yes", "yes", "yes"],
  ["Classes", "yes", "yes", "yes", "yes"],
  ["Inheritance and super", "yes", "yes", "yes", "no"],
  ["Generics", "yes", "yes", "yes", "yes"],
  ["Enums with match", "yes", "yes", "yes", "no"],
  ["Option / Result", "yes", "yes", "yes", "no"],
  ["try / catch / throw", "yes", "yes", "yes", "no"],
  ["defer", "yes", "yes", "yes", "wrong"],
  ["Closures that capture", "yes", "yes", "yes", "no"],
  ["share / strong counts", "yes", "yes", "yes", "no"],
  ["weak class references", "yes", "yes", "yes", "no"],
  ["async / await", "yes", "yes", "yes", "yes"],
  ["spawn a thread", "no", "yes", "yes", "no"],
  ["Overflow is an error", "yes", "yes", "yes", "no"],
  ["Out-of-range index is an error", "yes", "yes", "yes", "no"],
  ["Destructuring swap", "yes", "yes", "yes", "no"],
  ["Spread and ??", "yes", "yes", "yes", "yes"],
  ["Decorators", "yes", "yes", "yes", "wrong"],
  ["Regions", "yes", "no", "no", "wrong"],
  ["Raw memory (unsafe)", "yes", "yes", "yes", "no"],
  ["import Math", "yes", "yes", "yes", "wrong"],
  ["JSON", "yes", "yes", "no", "wrong"],
  ["File system", "yes", "yes", "yes", "wrong"],
];
export const score = (i: number) => ENGINE_MATRIX.filter((r) => r[i + 1] === 'yes').length;
