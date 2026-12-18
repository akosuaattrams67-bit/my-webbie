// shop page - show products and filter them

const productGrid = document.getElementById('productGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

function displayProducts(list) {
    productGrid.innerHTML = '';

    list.forEach(function (product) {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">GH₵ ${product.price}</p>
                <button class="add-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
    });
}

// filter buttons
filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        // remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;

        if (category === 'all') {
            displayProducts(products);
        } else {
            const filtered = products.filter(p => p.category === category);
            displayProducts(filtered);
        }
    });
});

// show everything when page loads
displayProducts(products);
