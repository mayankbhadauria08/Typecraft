// The passages of an exam practice test, wherever they live (docs/EXAM-MODES.md §9): the built-in ones in
// src/passages. Every server module that needs a passage asks here, so passages kept elsewhere can join them.
import { builtIn } from './passages/index.js';

/** The passages of a test (or of the drills), in order. */
export async function listPassages(env, mode) {
  return builtIn(mode);
}

/** One passage of a test by its id, or null. */
export async function findPassage(env, mode, id) {
  return (await listPassages(env, mode)).find((p) => p.id === id) || null;
}
