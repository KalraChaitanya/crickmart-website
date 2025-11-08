document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "MRF Genius Bat", price: 2499, img: "images/bat.png" },
    { id: 2, name: "SG Test Ball", price: 499, img: "images/ball.png" },
    { id: 3, name: "Kookaburra Gloves", price: 799, img: "images/gloves.png" },
    { id: 4, name: "Adidas Pads", price: 1299, img: "images/pads.png" },
    { id: 5, name: "SS Helmet", price: 999, img: "images/helmet.png" },
    { id: 6, name: "Puma Cricket Shoes", price: 1799, img: "images/shoes.png" }
  ];

  // 🏏 Display Products
  const list = document.getElementById('product-list');
  if (list) {
    products.forEach(p => {
      const div = document.createElement('div');
      div.classList.add('product-card');
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart 🛒</button>
      `;
      list.appendChild(div);
    });
  }

  // 🧾 Display Cart
  if (document.getElementById('cart-items')) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.getElementById('cart-items');
    const totalDisplay = document.getElementById('total');
    let total = 0;

    cart.forEach((item, i) => {
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
        <button onclick="removeFromCart(${i})">Remove</button>
      `;
      total += item.price;
      cartContainer.appendChild(div);
    });
    totalDisplay.textContent = total;
  }

  // 📦 Orders
  if (document.getElementById('order-list')) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const container = document.getElementById('order-list');
    if (orders.length === 0) {
      container.innerHTML = "<p>No orders yet.</p>";
    } else {
      orders.forEach(o => {
        const div = document.createElement('div');
        div.classList.add('order-card');
        div.innerHTML = `
          <img src="${o.img}">
          <h4>${o.name}</h4>
          <p>₹${o.price}</p>
        `;
        container.appendChild(div);
      });
    }
  }
});

// 🛒 Add to Cart
function addToCart(id) {
  const products = [
    { id: 1, name: "MRF Genius Bat", price: 2499, img: "images/bat.png" },
    { id: 2, name: "SG Test Ball", price: 499, img: "images/ball.png" },
    { id: 3, name: "Kookaburra Gloves", price: 799, img: "images/gloves.png" },
    { id: 4, name: "Adidas Pads", price: 1299, img: "images/pads.png" },
    { id: 5, name: "SS Helmet", price: 999, img: "images/helmet.png" },
    { id: 6, name: "Puma Cricket Shoes", price: 1799, img: "images/shoes.png" }
  ];
  const product = products.find(p => p.id === id);
  if (!product) return;
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload();
}

function placeOrder() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) return alert("Your cart is empty!");
  localStorage.setItem('orders', JSON.stringify(cart));
  localStorage.removeItem('cart');
  alert("Order placed successfully!");
  location.href = "order.html";
}

function addProduct(e) {
  e.preventDefault();
  alert("Product added (local only, demo purpose)");
}
