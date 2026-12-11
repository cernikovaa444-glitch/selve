const cartItems = [...document.querySelectorAll('.cart-row[data-unit-price]')];
const orderItems = [...document.querySelectorAll('.mini-product[data-unit-price]')];
const limit = 99;
const rubles = amount => new Intl.NumberFormat('ru-RU').format(amount) + '\u00a0₽';
const saved = (new URLSearchParams(location.search).get('qty') || '').split(',');
const items = cartItems.length ? cartItems : orderItems;
const quantity = items.map((_, i) => /^[1-9][0-9]?$/.test(saved[i] || '') ? Number(saved[i]) : 1);
const subtotal = document.querySelector('[data-subtotal]');

function render() {
  let total = 0;
  items.forEach((row, i) => {
    const amount = Number(row.dataset.unitPrice) * quantity[i];
    total += amount;
    const price = row.querySelector('.price, [data-line-total]');
    price.textContent = rubles(amount);

    if (cartItems.length) {
      const input = row.querySelector('.quantity input');
      input.value = quantity[i];
      input.setAttribute('aria-label', 'Количество: ' + quantity[i]);
      row.querySelector('[data-minus]').disabled = quantity[i] === 1;
      row.querySelector('[data-plus]').disabled = quantity[i] === limit;
    } else {
      const label = row.querySelector('[data-item-quantity]');
      label.textContent = ' × ' + quantity[i];
      label.hidden = quantity[i] === 1;
    }
  });
  subtotal.textContent = rubles(total);
  const changed = quantity.some(value => value > 1);
  const state = quantity.join(',');
  if (cartItems.length) {
    document.querySelector('.cart-total a').href = changed
      ? 'checkout.html?' + new URLSearchParams({ qty: state })
      : 'checkout.html';
  } else {
    const field = document.querySelector('input[name="qty"]');
    field.value = state;
    field.disabled = !changed;
    document.querySelectorAll('[data-delivery-price]').forEach(option => {
      document.querySelector('[data-delivery-total="' + option.value + '"]').textContent =
        rubles(total + Number(option.dataset.deliveryPrice));
    });
  }
}

cartItems.forEach((row, i) => {
  row.querySelector('[data-minus]').addEventListener('click', () => {
    quantity[i] = Math.max(1, quantity[i] - 1);
    render();
  });
  row.querySelector('[data-plus]').addEventListener('click', () => {
    quantity[i] = Math.min(limit, quantity[i] + 1);
    render();
  });
});
if (items.length) render();
