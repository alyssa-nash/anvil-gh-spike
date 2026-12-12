import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total } from '../src/cart.js';

test('total adds prices', () => {
  assert.equal(total([{ price: 2 }, { price: 3 }]), 5);
});

test('SAVE10 takes 10% off', () => {
  assert.equal(total([{ price: 20 }, { price: 30 }], 'SAVE10'), 45);
});
