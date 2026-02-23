// LUXRAY - Cart & shared logic

const CART_KEY = 'luxray_cart';

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.querySelector('.cart-count');
  if (badge) {
    const cart = getCart();
    const count = cart.reduce((s, i) => s + i.qty, 0);
    badge.textContent = count;
  }
}

function addToCart(id, name, price, image, colour, size) {
  const cart = getCart();
  const key = `${id}-${colour || ''}-${size || ''}`;
  const existing = cart.find(i => `${i.id}-${i.colour || ''}-${i.size || ''}` === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1, image, colour, size });
  }
  saveCart(cart);
}

// Initialize cart badge
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();

  // Add to cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = parseInt(card.dataset.price, 10);
      const image = card.dataset.image || '';
      const colour = card.querySelector('.product-colour')?.value || '';
      const size = card.querySelector('.product-size')?.value || '';
      addToCart(id, name, price, image, colour, size);
      btn.textContent = 'Added ✓';
      btn.style.background = '#22c55e';
      setTimeout(() => {
        btn.textContent = 'Add to Bag';
        btn.style.background = '';
      }, 1500);
    });
  });
});
