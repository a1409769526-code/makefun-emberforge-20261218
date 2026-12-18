// Emberforge — make.fun "Make the best card game" entry (Node 22, standard library only).
//
// The playable game lives in game/index.html: one self-contained file, no assets,
// no network, keyboard + mouse. Open it in a desktop browser and duel the Warden.
//
// This entrypoint hands the entry in. It copies game/ and screenshots/ into the
// output directory (MAKEFUN_OUTPUT_DIR, or /output in the grader) and writes
// dossier.json with the vendored make.fun library, so the dossier matches what
// the scorer recomputes from the same files. The copy is deterministic.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: open game/index.html in Chrome (it needs no server).

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Lean handoff: two recursive copies and one dossier write, nothing else, so
// the grader run finishes well inside its time budget.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps for game entries. text_max_bytes shapes the dossier bytes;
// the rest refuse an entry the scorer would refuse anyway (more than 4
// screenshots, one over 256 KiB, an oversized game/ tree or path).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Emberforge: game/ and screenshots/ copied to ${out}, dossier.json written.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`Emberforge: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
