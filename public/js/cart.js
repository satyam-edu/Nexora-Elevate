// Pure cart logic. A cart is { [productId]: quantity }.
const Cart = {
  MAX: 10,
  setQty(cart, id, qty) {
    const next = { ...cart };
    if (qty > 0) next[id] = Math.min(qty, Cart.MAX);
    else delete next[id];
    return next;
  },
  add: (cart, id) => Cart.setQty(cart, id, (cart[id] || 0) + 1),
  count: (cart) => Object.values(cart).reduce((a, b) => a + b, 0),
  total: (cart, products) => products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0),
};
if (typeof module !== 'undefined') module.exports = Cart;
