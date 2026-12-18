// Supabase refuses an UPDATE or DELETE with no WHERE when it arrives through the API (its "safeupdate"
// guard), even inside a database function. A function written that way works when tried from the SQL
// editor and fails for a signed-in person: that is how the city-by-city switch broke. This check reads
// every migration and names any such statement.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const folder = new URL('../../supabase/migrations/', import.meta.url);

test('no UPDATE or DELETE in a migration is without a WHERE', () => {
  const found = [];
  for (const name of readdirSync(folder).filter((file) => file.endsWith('.sql')).sort()) {
    const sql = readFileSync(new URL(name, folder), 'utf8').replace(/--[^\n]*/g, '');
    for (const match of sql.matchAll(/\b(?:update\s+(?:\w+\.)?\w+\s+set\b|delete\s+from\s+(?:\w+\.)?\w+)[^;]*;/gi)) {
      if (!/\bwhere\b/i.test(match[0])) found.push(`${name}: ${match[0].replace(/\s+/g, ' ').slice(0, 120)}`);
    }
  }
  assert.deepEqual(found, []);
});
