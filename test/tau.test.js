'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const tau = require('../src/tau.js');

test('require devolve o número: τ = 2π', () => {
  assert.equal(tau, Math.PI * 2);
  assert.equal(tau, 6.283185307179586);
});

test('circunferência (C = τr)', () => {
  const circumference = (radius) => tau * radius;
  assert.equal(circumference(10), 62.83185307179586);
  assert.equal(circumference(1), tau);
  assert.equal(circumference(0), 0);
});

test('fórmula de Euler: e^(iτ) = 1', () => {
  // cos(τ) + i·sin(τ) = 1 + 0i (com erro de ponto flutuante)
  assert.equal(Math.cos(tau), 1);
  assert.ok(Math.abs(Math.sin(tau)) < 1e-15);
});
