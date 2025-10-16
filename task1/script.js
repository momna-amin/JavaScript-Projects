let cart = [];

// Add item to cart
function addToCart(itemName, price) {
  try {
    if (!itemName || isNaN(price) || price <= 0) throw "Invalid product!";
    let existing = cart.find(i => i.name === itemName);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name: itemName, price: price, quantity: 1 });
    }
    displayCart();
  } catch (error) {
    alert("Error: " + error);
  }
}

// Remove item
function removeFromCart(itemName) {
  cart = cart.filter(i => i.name !== itemName);
  displayCart();
}

// Display cart
function displayCart() {
  const cartBody = document.getElementById("cartBody");
  cartBody.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    let subtotal = item.price * item.quantity;
    total += subtotal;
    cartBody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.quantity}</td>
        <td>${subtotal}</td>
        <td><button class="remove-btn" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">Remove</button></td>
      </tr>`;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}
