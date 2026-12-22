import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const line = "One egg, wearing a tiny crown of chili crisp, on toast that finally believes in itself.";
writeFileSync(join(out, 'entry.txt'), line + "\n");
