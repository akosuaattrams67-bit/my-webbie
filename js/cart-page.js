// cart page - show items, change quantity, remove, checkout

const cartItemsDiv = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const deliveryEl = document.getElementById('delivery');
const totalEl = document.getElementById('cartTotal');
const cartSummary = document.getElementById('cartSummary');

const DELIVERY_FEE = 30; // flat delivery fee in cedis

function showCart() {
    const cart = getCart();

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty.</p>
                <a href="shop.html" class="btn">Go Shopping</a>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }

    cartSummary.style.display = 'block';
    let subtotal = 0;
    cartItemsDiv.innerHTML = '';

    cart.forEach(function (item) {
        const product = products.find(p => p.id === item.id);
        subtotal += product.price * item.qty;

        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <p>${product.name}</p>
                <div class="qty-controls">
                    <button onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <p>GH₵ ${product.price * item.qty}</p>
                <button class="remove-btn" onclick="removeItem(${item.id})">&times;</button>
            </div>
        `;
    });

    subtotalEl.textContent = 'GH₵ ' + subtotal;
    deliveryEl.textContent = 'GH₵ ' + DELIVERY_FEE;
    totalEl.textContent = 'GH₵ ' + (subtotal + DELIVERY_FEE);
}

function changeQty(id, amount) {
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    item.qty += amount;

    // remove the item if quantity goes to 0
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart(cart);
    updateCartCount();
    showCart();
}

function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    updateCartCount();
    showCart();
}

document.getElementById('clearBtn').addEventListener('click', function () {
    if (confirm('Are you sure you want to clear your cart?')) {
        saveCart([]);
        updateCartCount();
        showCart();
    }
});

document.getElementById('checkoutBtn').addEventListener('click', function () {
    alert('Thank you for your order! (Payment is not set up yet)');
    saveCart([]);
    updateCartCount();
    showCart();
});

showCart();
