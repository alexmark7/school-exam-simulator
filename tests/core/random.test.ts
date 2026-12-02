import { describe, expect, it } from 'vitest';
import { createRng as legacyCreateRng, hashString as legacyHashString } from '../../src/data/generate-web1-mock';
import { newSeed, rngFromSeed } from '../../src/core/random';

describe('shared seeded RNG', () => {
  it('reproduces the same sequence for the same string seed', () => {
    expect(rngFromSeed('a').int(1000)).toBe(rngFromSeed('a').int(1000));
  });

  it('matches the WEB1 generator RNG so existing seeds keep their output', () => {
    const shared = rngFromSeed('web1:v1:seed:q1');
    const legacy = legacyCreateRng(legacyHashString('web1:v1:seed:q1'));
    expect([shared.next(), shared.int(50), shared.shuffle([1, 2, 3, 4, 5])]).toEqual([
      legacy.next(),
      legacy.int(50),
      legacy.shuffle([1, 2, 3, 4, 5]),
    ]);
  });

  it('creates 12-character base-36 seeds that differ between calls', () => {
    const first = newSeed();
    const second = newSeed();
    expect(first).toMatch(/^[0-9a-z]{12}$/);
    expect(second).toMatch(/^[0-9a-z]{12}$/);
    expect(first).not.toBe(second);
  });
});
