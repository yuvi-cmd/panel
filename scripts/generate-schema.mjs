// Auto-generate schema.sql from the SCHEMA sources in src/.
// Sources: src/backend/db.js (SCHEMA), src/mak/schema.js (SCHEMA),
// src/bcore/schema.js (SCHEMA), src/backend/opencode.js (OPENCODE_SCHEMA),
// src/backend/opencode-admin.js (ADMIN_SCHEMA).
// All statements are CREATE TABLE IF NOT EXISTS, so concatenation is safe.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const SOURCES = [
  ['src/backend/db.js', /export const SCHEMA = `([\s\S]*?)`;/],
  ['src/mak/schema.js', /export const SCHEMA = `([\s\S]*?)`;/],
  ['src/bcore/schema.js', /export const SCHEMA = `([\s\S]*?)`;/],
  ['src/backend/opencode.js', /const OPENCODE_SCHEMA = `([\s\S]*?)`;/],
  ['src/backend/opencode-admin.js', /const ADMIN_SCHEMA = `([\s\S]*?)`;/],
];

function extract(file, re) {
  const src = readFileSync(join(root, file), 'utf8');
  const m = src.match(re);
  if (!m) throw new Error('No match for ' + file);
  return m[1].replace(/\\(['`\\])/g, '$1');
}

const parts = SOURCES.map(([file, re]) => extract(file, re).trim()).filter(Boolean);
const sql = parts.join('\n\n').trim() + '\n';

const header = `-- AUTO-GENERATED from src schema sources — do not edit by hand.
-- Regenerate: node scripts/generate-schema.mjs
`;

writeFileSync(join(root, 'schema.sql'), header + sql);
console.log('schema.sql generated:', sql.split(';').length - 1, 'statements');
