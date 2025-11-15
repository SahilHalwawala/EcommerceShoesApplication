const API_URL = 'http://localhost:8080';

// Helper to update cart count in header
function updateCartCount() {
    fetch(`${API_URL}/cart`)
        .then(res => res.json())
        .then(cartItems => {
            const countEl = document.getElementById('cart-count');
            if (countEl) countEl.textContent = cartItems.length;
        })
        .catch(err => console.error(err));
}

// ----- PRODUCT PAGE -----
if (document.getElementById('product-grid')) {
    fetch(`${API_URL}/products`)
        .then(res => res.json())
        .then(products => {
            const grid = document.getElementById('product-grid');
            products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p>SKU: ${product.sku}</p>
          <p>$${product.price}</p>
          <button onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Add to Cart</button>
        `;
                grid.appendChild(card);
            });
        })
        .catch(err => console.error(err));
}

function addToCart(productId, name, price, image) {
    fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, name, price, image })
    })
        .then(res => res.json())
        .then(() => {
            alert(`${name} added to cart`);
            updateCartCount();
        })
        .catch(err => console.error(err));
}

// ----- CART PAGE -----
if (document.getElementById('cart-items')) {
    const totalEl = document.getElementById('total');
    const cartItemsEl = document.getElementById('cart-items');
    const emptyCartBtn = document.getElementById('empty-cart');

    function loadCart() {
        fetch(`${API_URL}/cart`)
            .then(res => res.json())
            .then(cartItems => {
                cartItemsEl.innerHTML = '';
                let total = 0;
                cartItems.forEach(item => {
                    total += item.price;
                    const div = document.createElement('div');
                    div.className = 'cart-item';
                    div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <span>${item.name} - $${item.price}</span>
            <button onclick="removeFromCart(${item.id})">Remove</button>
          `;
                    cartItemsEl.appendChild(div);
                });
                totalEl.textContent = total.toFixed(2);
                updateCartCount();
            })
            .catch(err => console.error(err));
    }

    window.removeFromCart = function(id) {
        fetch(`${API_URL}/cart/${id}`, { method: 'DELETE' })
            .then(() => loadCart())
            .catch(err => console.error(err));
    }

    emptyCartBtn.addEventListener('click', () => {
        fetch(`${API_URL}/cart/emptycart`, { method: 'DELETE' })
            .then(() => loadCart())
            .catch(err => console.error(err));
    });

    loadCart();
}

// Update cart count on initial page load
updateCartCount();
