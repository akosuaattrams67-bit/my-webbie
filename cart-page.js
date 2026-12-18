// shows the items on the cart page

const cartItemsDiv = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

function showCart() {
    const cart = getCart();

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        cartTotal.textContent = '';
        return;
    }

    let total = 0;
    cartItemsDiv.innerHTML = '';

    cart.forEach(function (item) {
        const product = products.find(p => p.id === item.id);
        total += product.price * item.qty;

        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <p>${product.name}</p>
                <p>Qty: ${item.qty}</p>
                <p>GH₵ ${product.price * item.qty}</p>
            </div>
        `;
    });

    cartTotal.textContent = 'Total: GH₵ ' + total;
}

showCart();
