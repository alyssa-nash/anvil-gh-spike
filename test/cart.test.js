import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total } from '../src/cart.js';

test('total adds prices', () => {
  assert.equal(total([{ price: 2 }, { price: 3 }]), 5);
});
