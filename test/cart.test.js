const test = require('node:test');
const assert = require('node:assert');
const Cart = require('../public/js/cart');

test('add, cap, remove, totals', () => {
  let c = Cart.add(Cart.add({}, 1), 1);
  c = Cart.add(c, 2);
  assert.strictEqual(Cart.count(c), 3);
  assert.strictEqual(Cart.total(c, [{ id: 1, price: 69 }, { id: 2, price: 449 }]), 587);
  assert.strictEqual(Cart.setQty(c, 1, 99)[1], Cart.MAX);
  assert.deepStrictEqual(Cart.setQty(c, 1, 0), { 2: 1 });
});
