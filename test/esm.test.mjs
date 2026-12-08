import test from 'node:test';
import assert from 'node:assert/strict';

import tauDefault, { tau, TAU } from '../src/tau.mjs';

test('ESM: default é 2π', () => {
  assert.equal(tauDefault, Math.PI * 2);
});

test('ESM: named exports são o mesmo número', () => {
  assert.equal(tau, tauDefault);
  assert.equal(TAU, tauDefault);
});

test('ESM: dá pra estender o Math', () => {
  Math.TAU = tauDefault;
  assert.equal(Math.TAU / Math.PI, 2);
  delete Math.TAU;
});
