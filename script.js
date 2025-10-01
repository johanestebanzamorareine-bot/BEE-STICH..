let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement('li');

    li.innerHTML = `
      <span>${item.name} - ${item.price.toFixed(2)}€ - Color: ${item.color || 'No especificado'}</span>
      <button onclick="editItem(${index})">Editar</button>
      <button onclick="removeItem(${index})">Eliminar</button>
    `;

    cartItems.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = `${total.toFixed(2)}€`;
  updateCartCount();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCart();
}

function editItem(index) {
  const newColor = prompt(`Nuevo color para ${cart[index].name}:`, cart[index].color || '');
  if (newColor !== null) {
    cart[index].color = newColor;
    updateCartCount();
    renderCart();
  }
}

// Agregar productos al carrito
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.getAttribute('data-name');
    const price = parseFloat(button.getAttribute('data-price'));
    const color = button.getAttribute('data-color') || prompt(`Elige un color para ${name}:`, 'Rojo');

    cart.push({ name, price, color });
    updateCartCount();
    alert(`${name} fue agregado al carrito con color ${color}.`);
  });
});

// Abrir carrito
document.getElementById('view-cart-btn').addEventListener('click', () => {
  document.getElementById('cart-modal').classList.remove('hidden');
  renderCart();
});

// Cerrar carrito
function closeCart() {
  document.getElementById('cart-modal').classList.add('hidden');
}

// Vaciar carrito
function clearCart() {
  cart = [];
  localStorage.removeItem('cart');
  renderCart();
}
