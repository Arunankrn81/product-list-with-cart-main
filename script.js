const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const modal = document.getElementById("modal");
const modalItems = document.getElementById("modal-items");
const newOrderBtn = document.getElementById("new-order-btn");

let products = [];
let cart = [];

fetch("./data.json")
    .then((res) => res.json())
    .then((data) => {
        products = data;
        showProducts();
        updateCart();
    });

function showProducts() {
    productsContainer.innerHTML = "";

    products.forEach((product, index) => {
        const cartItem = cart.find((item) => item.name === product.name);
        const quantity = cartItem ? cartItem.quantity : 0;

        productsContainer.innerHTML += `
      <div class="product-card">
        <div class="product-image ${quantity > 0 ? "active" : ""}">
          <img src="${product.image.desktop}" alt="${product.name}">

          ${quantity === 0
                ? `<button class="add-btn" onclick="addToCart(${index})">
                  <img src="./assets/images/icon-add-to-cart.svg" alt="">
                  Add to Cart
                </button>`
                : `<div class="quantity-btn">
                  <button onclick="decreaseQuantity(${index})">
                    <img src="./assets/images/icon-decrement-quantity.svg" alt="">
                  </button>
                  <span>${quantity}</span>
                  <button onclick="increaseQuantity(${index})">
                    <img src="./assets/images/icon-increment-quantity.svg" alt="">
                  </button>
                </div>`
            }
        </div>

        <div class="product-info">
          <p class="category">${product.category}</p>
          <p class="name">${product.name}</p>
          <p class="price">$${product.price.toFixed(2)}</p>
        </div>
      </div>
    `;
    });
}

function addToCart(index) {
    cart.push({
        ...products[index],
        quantity: 1,
    });

    showProducts();
    updateCart();
}

function increaseQuantity(index) {
    const product = products[index];
    const item = cart.find((item) => item.name === product.name);

    if (item) {
        item.quantity++;
    }

    showProducts();
    updateCart();
}

function decreaseQuantity(index) {
    const product = products[index];
    const item = cart.find((item) => item.name === product.name);

    if (!item) return;

    item.quantity--;

    if (item.quantity === 0) {
        cart = cart.filter((cartItem) => cartItem.name !== product.name);
    }

    showProducts();
    updateCart();
}

function removeFromCart(name) {
    cart = cart.filter((item) => item.name !== name);

    showProducts();
    updateCart();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = `
      <div class="empty-cart">
        <img src="./assets/images/illustration-empty-cart.svg" alt="">
        <p>Your added items will appear here</p>
      </div>
    `;
        return;
    }

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach((item) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <p class="cart-item-name">${item.name}</p>
          <div class="cart-row">
            <span>
              <span class="qty">${item.quantity}x</span>
              @ $${item.price.toFixed(2)}
            </span>
            <strong>$${itemTotal.toFixed(2)}</strong>
          </div>
        </div>

        <button class="remove-btn" onclick="removeFromCart('${item.name}')">
          <img src="./assets/images/icon-remove-item.svg" alt="">
        </button>
      </div>
    `;
    });

    cartItems.innerHTML += `
    <div class="total">
      <span>Order Total</span>
      <strong>$${total.toFixed(2)}</strong>
    </div>

    <div class="carbon">
      <img src="./assets/images/icon-carbon-neutral.svg" alt="">
      <p>This is a <strong>carbon-neutral</strong> delivery</p>
    </div>

    <button class="confirm-btn" onclick="confirmOrder()">Confirm Order</button>
  `;
}

function confirmOrder() {
    modal.classList.remove("hidden");

    let total = 0;
    modalItems.innerHTML = "";

    cart.forEach((item) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        modalItems.innerHTML += `
      <div class="modal-item">
        <div>
          <p class="cart-item-name">${item.name}</p>
          <span>
            <span class="qty">${item.quantity}x</span>
            @ $${item.price.toFixed(2)}
          </span>
        </div>
        <strong>$${itemTotal.toFixed(2)}</strong>
      </div>
    `;
    });

    modalItems.innerHTML += `
    <div class="total">
      <span>Order Total</span>
      <strong>$${total.toFixed(2)}</strong>
    </div>
  `;
}

newOrderBtn.addEventListener("click", () => {
    cart = [];
    updateCart();
    showProducts();
    modal.classList.add("hidden");
});