// cart functions - the cart is saved in localStorage so it stays after refresh

function getCart() {
    const cart = localStorage.getItem('akoveCart');
    if (cart) {
        return JSON.parse(cart);
    }
    return [];
}

function saveCart(cart) {
    localStorage.setItem('akoveCart', JSON.stringify(cart));
}

function addToCart(id) {
    let cart = getCart();
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: id, qty: 1 });
    }

    saveCart(cart);
    updateCartCount();
    showToast('Added to cart!');
}

// small popup message instead of alert()
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(function () {
        toast.classList.remove('show');
    }, 2000);
}

function updateCartCount() {
    const cart = getCart();
    let count = 0;
    cart.forEach(item => count += item.qty);

    const countEl = document.getElementById('cartCount');
    if (countEl) {
        countEl.textContent = count;
    }
}

// listen for clicks on any "add to cart" button
// (using document because shop buttons are made with JS)
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('add-btn')) {
        const id = Number(e.target.dataset.id);
        addToCart(id);
    }
});

updateCartCount();
