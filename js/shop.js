// shop page - show products, search, filter, sort and quick view

const productGrid = document.getElementById('productGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const noResults = document.getElementById('noResults');

let currentCategory = 'all';

function displayProducts(list) {
    productGrid.innerHTML = '';

    if (list.length === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }

    list.forEach(function (product) {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" onclick="openModal(${product.id})">
                <h3>${product.name}</h3>
                <p class="price">GH₵ ${product.price}</p>
                <button class="add-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
    });
}

// runs every time the search, filter or sort changes
function updateProducts() {
    let list = products;

    // 1. filter by category
    if (currentCategory !== 'all') {
        list = list.filter(p => p.category === currentCategory);
    }

    // 2. search by name
    const search = searchInput.value.toLowerCase().trim();
    if (search !== '') {
        list = list.filter(p => p.name.toLowerCase().includes(search));
    }

    // 3. sort (copy the array first so we don't change the original)
    list = [...list];
    const sort = sortSelect.value;
    if (sort === 'low') {
        list.sort((a, b) => a.price - b.price);
    } else if (sort === 'high') {
        list.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
        list.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(list);
}

filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        updateProducts();
    });
});

searchInput.addEventListener('input', updateProducts);
sortSelect.addEventListener('change', updateProducts);

// ---------- quick view modal ----------
const modal = document.getElementById('modal');

function openModal(id) {
    const product = products.find(p => p.id === id);
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalPrice').textContent = 'GH₵ ' + product.price;
    document.getElementById('modalDesc').textContent = product.description;
    document.getElementById('modalAddBtn').dataset.id = product.id;
    modal.classList.add('open');
}

document.getElementById('closeModal').addEventListener('click', function () {
    modal.classList.remove('open');
});

// close when clicking outside the box
modal.addEventListener('click', function (e) {
    if (e.target === modal) {
        modal.classList.remove('open');
    }
});

updateProducts();
