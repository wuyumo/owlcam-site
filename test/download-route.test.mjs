import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('/zh/download rewrites to the same handler as /download', () => {
  const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  const english = vercel.rewrites.find((rule) => rule.source === '/download');
  const chinese = vercel.rewrites.find((rule) => rule.source === '/zh/download');

  assert.ok(english, 'missing /download rewrite');
  assert.equal(english.destination, '/api/download');
  assert.ok(chinese, 'missing /zh/download rewrite');
  assert.equal(chinese.destination, english.destination);
});
