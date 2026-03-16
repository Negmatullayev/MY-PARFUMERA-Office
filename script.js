let products = [
    { id: 1, name: "Nivea Men", price: 100000, brand: "Nivea", type: "erkak", category: "ClassicMen", rating: 4.8, reviews: 245, image: "./p1.jpg", description: "Klassik va maskulin hid", stock: 2, badge: "popular", discount: 10 },
    { id: 2, name: "Tush", price: 14990, brand: "chanel", type: "ayol", category: "ClassicWomen", rating: 4.9, reviews: 382, image: "./p2.jpg", description: "Ajoyib va o'ziga xos hid", stock: 30, badge: "new" },
    { id: 3, name: "Tide", price: 17647, brand: "Tide", type: "ayol", category: "ModernMen", rating: 4.7, reviews: 198, image: "./p3.jpg", description: "Javon va enerjik hid", stock: 30, discount: 15 },
    { id: 4, name: "Dove", price: 13000, brand: "Dove", type: "ayol", category: "Floral", rating: 4.6, reviews: 156, image: "./p4.jpg", description: "Tabiatiy va chiroyli", stock: 30, badge: "new" },
    { id: 5, name: "Shampoo (Heat & Shampoo)", price: 14990, brand: "chanel", type: "lux", category: "Luxury", rating: 4.9, reviews: 89, image: "./p5.jpg", description: "Premium va eksklyuziv", stock: 30, badge: "lux" },
    { id: 6, name: "Pantene Pro-V Shampoo", price: 14990, brand: "pantene", type: "lux", category: "ClassicMen", rating: 4.5, reviews: 312, image: "./p6.jpg", description: "Klassik odorifik", stock: 30, discount: 20 },
    { id: 7, name: "Infallible Concealer", price: 14990, brand: "fenty", type: "ayol", category: "Floral", rating: 4.4, reviews: 167, image: "./p7.jpg", description: "Yangi parfum ", stock: 30, badge: "new" },
//     { id: 8, name: "Issey Miyake", price: 1400000, brand: "tomford", type: "unisex", category: "Oriental", rating: 4.7, reviews: 134, image: "https://images.unsplash.com/photo-1588405748406-a7416b3b04a3?w=300&h=300&fit=crop", description: "Noyob va minimalist", stock: 35, discount: 5 },
//     { id: 9, name: "Creed Aventus", price: 3000000, brand: "chanel", type: "lux", category: "Luxury", rating: 5, reviews: 56, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop", description: "Haqiqiy hashamatli", stock: 10, badge: "lux", discount: 0 },
//     { id: 10, name: "Paco Rabanne 1 Million", price: 950000, brand: "dior", type: "erkak", category: "ModernMen", rating: 4.6, reviews: 245, image: "https://images.unsplash.com/photo-1597318911063-e99040a4cd12?w=300&h=300&fit=crop", description: "Ajoyib va zaharli", stock: 50, discount: 12 },
//     { id: 11, name: "Lancôme La Vie Est Belle", price: 1250000, brand: "chanel", type: "ayol", category: "Floral", rating: 4.8, reviews: 198, image: "https://images.unsplash.com/photo-1548694486-3ba72c4c2ff3?w=300&h=300&fit=crop", description: "Shirin va romintik", stock: 45, discount: 8 },
//     { id: 12, name: "Yves Saint Laurent Black Opium", price: 1350000, brand: "versace", type: "ayol", category: "Oriental", rating: 4.7, reviews: 267, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&h=300&fit=crop", description: "Rang va sirli", stock: 30, discount: 15 },
 ];

let cart = [];
let favorites = [];
let orders = [];
let notifications = [];
let currentUser = null;
let filteredProducts = [...products];

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').style.display = 'none';
    }, 2000);
    
    loadFromLocalStorage();
    updateBadges();
});

function validateAndLogin() {
    const phone = document.getElementById('phoneInput').value.trim();
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();

    let isValid = true;

    if (phone.length < 5) {
        document.getElementById('phoneError').textContent = '❌ Telefon raqam xato';
        isValid = false;
    } else {
        document.getElementById('phoneError').textContent = '';
    }

    if (name.length < 2) {
        document.getElementById('nameError').textContent = '❌ Ism kiritish majburiy';
        isValid = false;
    } else {
        document.getElementById('nameError').textContent = '';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = '❌ Email xato';
        isValid = false;
    } else {
        document.getElementById('emailError').textContent = '';
    }

    if (isValid) {
        currentUser = { phone, name, email };
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('shopPage').style.display = 'block';
        renderProducts(products);
        addNotification(`🎉 Xush kelibsiz, ${name}!`, 'success');
        saveToLocalStorage();
    }
}

function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    const loading = document.getElementById('productsLoading');
    const noProducts = document.getElementById('noProducts');

    if (productsToRender.length === 0) {
        grid.innerHTML = '';
        noProducts.style.display = 'block';
        return;
    }

    noProducts.style.display = 'none';
    grid.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const isFavorite = favorites.find(f => f.id === product.id);
    const discountedPrice = product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price;
    
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<div class="product-badge ${product.badge}">${product.badge.toUpperCase()}</div>` : ''}
                <button class="product-favorite" onclick="toggleFavorite(${product.id})">
                    ${isFavorite ? '❤️' : '🤍'}
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.type}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    <span class="stars">⭐ ${product.rating}</span>
                    <span class="count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price-new">${discountedPrice.toLocaleString()} so'm</span>
                    ${product.discount ? `<span class="price-old">${product.price.toLocaleString()}</span>` : ''}
                </div>
                <div class="product-stock ${product.stock > 20 ? 'available' : 'low'}">
                    ${product.stock > 0 ? `📦 ${product.stock} ta` : '❌ Sotuvda yo\'q'}
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Qo'shish
                    </button>
                    <button class="btn-quick-view" onclick="openProductModal(${product.id})">
                        👁️
                    </button>
                </div>
            </div>
        </div>
    `;
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const isFavorite = favorites.find(f => f.id === product.id);
    const discountedPrice = product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price;

    const html = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h3>${product.name}</h3>
                <div class="product-detail-rating">
                    <span class="stars">⭐ ${product.rating}</span>
                    <span>(${product.reviews} sharh)</span>
                </div>
                <div class="product-detail-price">${discountedPrice.toLocaleString()} so'm</div>
                <div class="product-detail-desc">${product.description}</div>
                <div class="product-detail-specs">
                    <p><span>Brend:</span> <strong>${product.brand.toUpperCase()}</strong></p>
                    <p><span>Turi:</span> <strong>${product.type}</strong></p>
                    <p><span>Kategoriya:</span> <strong>${product.category}</strong></p>
                    <p><span>Qolgan:</span> <strong>${product.stock > 0 ? product.stock + ' ta' : 'Yo\'q'}</strong></p>
                </div>
                <div class="product-detail-qty">
                    <span>Miqdor:</span>
                    <button class="qty-btn" onclick="decreaseQty()">−</button>
                    <input type="number" class="qty-input" id="modalQty" value="1" min="1" max="${product.stock}">
                    <button class="qty-btn" onclick="increaseQty(${product.stock})">+</button>
                </div>
                <div class="product-detail-buttons">
                    <button class="btn-add-to-cart-large" onclick="addToCartFromModal(${product.id})">
                        🛒 Savatchaga Qo'shish
                    </button>
                    <button class="btn-add-to-favorites-large" onclick="toggleFavorite(${product.id}); renderProducts(filteredProducts)">
                        ${isFavorite ? '❤️' : '🤍'} Sevimli
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('productModalBody').innerHTML = html;
    document.getElementById('productModal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

function increaseQty(max) {
    const input = document.getElementById('modalQty');
    if (parseInt(input.value) < max) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQty() {
    const input = document.getElementById('modalQty');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCartFromModal(productId) {
    const qty = parseInt(document.getElementById('modalQty').value) || 1;
    for (let i = 0; i < qty; i++) {
        addToCart(productId);
    }
    closeProductModal();
}

// ============================================
// CART FUNCTIONS
// ============================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(c => c.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateBadges();
    saveToLocalStorage();
    addNotification(`✅ ${product.name} savatchaga qo'shildi!`, 'success');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateBadges();
    renderCartModal();
    saveToLocalStorage();
    addNotification('❌ Mahsulot savatdan olib tashlandi', 'warning');
}

function updateCartQty(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateBadges();
        renderCartModal();
        saveToLocalStorage();
    }
}

function openCart() {
    renderCartModal();
    document.getElementById('cartModal').classList.add('active');
}

function closeCartModal() {
    document.getElementById('cartModal').classList.remove('active');
}

function renderCartModal() {
    const body = document.getElementById('cartModalBody');

    if (cart.length === 0) {
        body.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Savatcha bo'sh!</p>
                <button class="btn-continue-shopping" onclick="closeCartModal()">🛍️ Xarid Davom Etish</button>
            </div>
        `;
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const subtotal = total;
    const tax = 0; // Soliq olib tashlandi
    const shipping = 0; // Yetkazib berish to'lovi olib tashlandi
    const finalTotal = subtotal;

    let html = `
        <div class="cart-items">
            ${cart.map((item, index) => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-content">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">
                            <span>${item.price.toLocaleString()} so'm</span>
                            ${item.quantity > 1 ? `&nbsp;×&nbsp;${item.quantity} = <strong>${(item.price * item.quantity).toLocaleString()} so'm</strong>` : ''}
                        </div>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="updateCartQty(${index}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
                            <button class="cart-item-remove" onclick="removeFromCart(${index})">🗑️</button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="cart-summary">
            <div class="cart-summary-row">
                <span>Mahsulotlar:</span>
                <span>${subtotal.toLocaleString()} so'm</span>
            </div>
            <div class="cart-summary-row">
                <span>Soliq (5%):</span>
                <span>${tax.toLocaleString()} so'm</span>
            </div>
            <div class="cart-summary-row">
                <span>Yetkazib berish:</span>
                <span>${shipping > 0 ? shipping.toLocaleString() + ' so\'m' : '🎁 BEPUL'}</span>
            </div>
            <div class="cart-summary-row total">
                <span>Jami:</span>
                <span>${finalTotal.toLocaleString()} so'm</span>
            </div>
        </div>

        <div class="cart-actions">
            <button class="btn-checkout" onclick="openCheckout()">💳 Rasmiylash</button>
            <button class="btn-continue-shopping" onclick="closeCartModal()">🛍️ Davom</button>
        </div>
    `;

    body.innerHTML = html;
}

// ============================================
// CHECKOUT
// ============================================

function openCheckout() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = 0; // Soliq olib tashlandi
    const shipping = 0; // Yetkazib berish to'lovi olib tashlandi
    const finalTotal = total;

    const html = `
        <div class="checkout-form">
            <h3>📦 Buyurtma Tafsilotlari</h3>
            <div class="form-group">
                <label>Ismingiz</label>
                <input type="text" value="${currentUser.name}" readonly>
            </div>
            <div class="form-group">
                <label>Telefon raqam</label>
                <input type="tel" value="${currentUser.phone}" readonly>
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" value="${currentUser.email}" readonly>
            </div>

            <h3 style="margin-top: 20px;">📍 Yetkazib Berish Manzili</h3>
            <div class="form-group">
                <label>Shahar</label>
                <input type="text" id="city" placeholder="Shahar kiriting" required>
            </div>
            <div class="form-group">
                <label>Ko'cha, Uy raqami</label>
                <input type="text" id="address" placeholder="Manzil kiriting" required>
            </div>
            <div class="form-group">
                <label>Postal kodi</label>
                <input type="text" id="postal" placeholder="Postal kodi" required>
            </div>

            <h3 style="margin-top: 20px;">💳 To'lov Usuli</h3>
            <div class="form-group">
                <label><input type="radio" name="payment" value="card" checked> Karta orqali</label>
                <label><input type="radio" name="payment" value="cash"> Naqd pul</label>
                <label><input type="radio" name="payment" value="transfer"> O'tkazmalar</label>
            </div>

            <div class="form-group" style="background: var(--light-color); padding: 15px; border-radius: 8px; margin-top: 20px;">
                <p><strong>Jami:</strong> ${(total + tax + shipping).toLocaleString()} so'm</p>
            </div>

            <button class="btn-checkout" onclick="completeOrder()">✅ Buyurtmani Tasdiqla</button>
        </div>
    `;

    document.getElementById('checkoutModalBody').innerHTML = html;
    document.getElementById('checkoutModal').classList.add('active');
    closeCartModal();
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
}

function completeOrder() {
    const city = document.getElementById('city').value;
    const address = document.getElementById('address').value;
    const postal = document.getElementById('postal').value;

    if (!city || !address || !postal) {
        addNotification('❌ Barcha maydonlarni to\'ldiring', 'error');
        return;
    }

    const order = {
        id: Date.now(),
        date: new Date().toLocaleDateString('uz-UZ'),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        city,
        address,
        postal,
        status: 'Tasdiqlandi ✅'
    };

    orders.push(order);
    cart = [];
    updateBadges();
    closeCheckoutModal();
    renderCartModal();
    saveToLocalStorage();
    addNotification(`🎉 Buyurtma rasmiylashtrildi! #${order.id}`, 'success');

    // Add order notification
    addNotification(`📦 Buyurtmaningiz ${order.city}ga yetkaziladi`, 'success');
}

// ============================================
// FAVORITES
// ============================================

function toggleFavorite(productId) {
    const product = products.find(p => p.id === productId);
    const index = favorites.findIndex(f => f.id === productId);

    if (index > -1) {
        favorites.splice(index, 1);
        addNotification(`💔 Sevimlilardan olib tashlandi`, 'warning');
    } else {
        favorites.push(product);
        addNotification(`❤️ Sevimlilar ga qo'shildi!`, 'success');
    }

    updateBadges();
    saveToLocalStorage();
    renderProducts(filteredProducts);
}

function openFavorites() {
    const body = document.getElementById('favoritesModalBody');

    if (favorites.length === 0) {
        body.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-heart"></i>
                <p>Sevimli mahsulot yo'q!</p>
            </div>
        `;
    } else {
        body.innerHTML = `<div class="products-grid">${favorites.map(p => createProductCard(p)).join('')}</div>`;
    }

    document.getElementById('favoritesModal').classList.add('active');
}

function closeFavoritesModal() {
    document.getElementById('favoritesModal').classList.remove('active');
}

// ============================================
// FILTERING & SEARCH
// ============================================

function filterByCategory(category) {
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.type === category);
    }
    renderProducts(filteredProducts);
    updateActiveNav(category);
    document.getElementById('currentCategory').textContent = category === 'all' ? 'Barcha mahsulotlar' : category;
}

function filterByPrice() {
    const maxPrice = document.getElementById('priceRange').value;
    document.getElementById('priceValue').textContent = parseInt(maxPrice).toLocaleString() + ' so\'m';
    
    filteredProducts = filteredProducts.filter(p => p.price <= maxPrice);
    renderProducts(filteredProducts);
}

function filterByRating() {
    const checkboxes = document.querySelectorAll('.filter-item input[type="checkbox"]');
    const ratings = [];

    checkboxes.forEach(cb => {
        if (cb.checked) ratings.push(parseInt(cb.value));
    });

    if (ratings.length === 0) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => ratings.some(r => p.rating >= r));
    }

    renderProducts(filteredProducts);
}

function filterByBrand() {
    const checkboxes = document.querySelectorAll('.filter-item input[type="checkbox"]');
    const brands = [];

    checkboxes.forEach(cb => {
        if (cb.checked && cb.value) brands.push(cb.value);
    });

    if (brands.length === 0) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => brands.includes(p.brand));
    }

    renderProducts(filteredProducts);
}

function filterByStock() {
    const checkboxes = document.querySelectorAll('.filter-item input[type="checkbox"]');
    let hasStock = false, hasLowStock = false;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            if (cb.value === 'instock') hasStock = true;
            if (cb.value === 'lowstock') hasLowStock = true;
        }
    });

    if (!hasStock && !hasLowStock) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => {
            if (hasStock && p.stock > 20) return true;
            if (hasLowStock && p.stock <= 20 && p.stock > 0) return true;
            return false;
        });
    }

    renderProducts(filteredProducts);
}

function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    let sorted = [...filteredProducts];

    switch(sortValue) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
            sorted.sort((a, b) => b.reviews - a.reviews);
            break;
        default:
            sorted.sort((a, b) => b.id - a.id);
    }

    renderProducts(sorted);
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.brand.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }

    renderProducts(filteredProducts);
}

function clearAllFilters() {
    document.getElementById('priceRange').value = 5000000;
    document.getElementById('priceValue').textContent = '5000000 so\'m';
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.filter-item input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('sortSelect').value = 'new';
    
    filteredProducts = [...products];
    renderProducts(filteredProducts);
    addNotification('🔄 Filtrlar o\'chirildi', 'info');
}

function updateActiveNav(category) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// ============================================
// PROFILE & NOTIFICATIONS
// ============================================

function openProfile() {
    const body = document.getElementById('profileModalBody');
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

    const html = `
        <div style="padding: 30px;">
            <div style="background: var(--light-color); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <p><strong>👤 Ism:</strong> ${currentUser.name}</p>
                <p><strong>📱 Telefon:</strong> ${currentUser.phone}</p>
                <p><strong>📧 Email:</strong> ${currentUser.email}</p>
            </div>

            <div style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <p><strong>📦 Buyurtmalar:</strong> ${totalOrders}</p>
                <p><strong>💰 Jami Xarchlagan:</strong> ${totalSpent.toLocaleString()} so'm</p>
            </div>

            <h3>📋 Oxirgi Buyurtmalar:</h3>
            <div>
                ${orders.length > 0 ? orders.slice(-5).reverse().map(order => `
                    <div style="background: var(--light-color); padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                        <p><strong>#${order.id}</strong> - ${order.date}</p>
                        <p>💵 ${order.total.toLocaleString()} so'm</p>
                        <p style="color: var(--success-color);">${order.status}</p>
                    </div>
                `).join('') : '<p>Buyurtma yo\'q</p>'}
            </div>

            <button class="btn-checkout" onclick="logout()" style="width: 100%; margin-top: 20px;">🚪 Chiqish</button>
        </div>
    `;

    body.innerHTML = html;
    document.getElementById('profileModal').classList.add('active');
}

function closeProfileModal() {
    document.getElementById('profileModal').classList.remove('active');
}

function openNotifications() {
    const body = document.getElementById('notificationsModalBody');

    if (notifications.length === 0) {
        body.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-bell"></i>
                <p>Bildirishnoma yo'q!</p>
            </div>
        `;
    } else {
        body.innerHTML = `
            <div style="padding: 20px;">
                ${notifications.slice().reverse().map((notif, index) => `
                    <div class="toast ${notif.type}" style="margin-bottom: 10px; position: static; animation: none;">
                        <span class="toast-icon">${notif.icon}</span>
                        <span class="toast-message">${notif.message}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    document.getElementById('notificationsModal').classList.add('active');
}

function closeNotificationsModal() {
    document.getElementById('notificationsModal').classList.remove('active');
}

function addNotification(message, type = 'info') {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    notifications.push({ message, type, icon: icons[type] || 'ℹ️' });
    if (notifications.length > 10) notifications.shift();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
        <span class="toast-message">${message}</span>
    `;
    document.getElementById('toastContainer').appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 4000);

    updateBadges();
    saveToLocalStorage();
}


function applyPromoCode() {
    const code = prompt('Promo kodni kiriting:');
    if (!code) return;

    const promos = {
        'ABUBAKR30': 30,
        'SAVE20': 20,
        'WELCOME10': 10,
        'VIP50': 50
    };

    if (promos[code.toUpperCase()]) {
        const discount = promos[code.toUpperCase()];
        addNotification(`🎉 ${discount}% chegirma qo'llanildi!`, 'success');
    } else {
        addNotification('❌ Promo kod xato!', 'error');
    }
}

function updateBadges() {
    document.getElementById('cartBadge').textContent = cart.length;
    document.getElementById('favoritesBadge').textContent = favorites.length;
    document.getElementById('notificationBadge').textContent = notifications.length;
}

function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('favorites', JSON.stringify(favorites));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('notifications', JSON.stringify(notifications));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

function loadFromLocalStorage() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    orders = JSON.parse(localStorage.getItem('orders')) || [];
    notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {
        document.getElementById('loginPage').style.display = 'flex';
        document.getElementById('shopPage').style.display = 'none';
    } else {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('shopPage').style.display = 'block';
        renderProducts(products);
    }
}

function logout() {
    currentUser = null;
    saveToLocalStorage();
    location.reload();
}

// Close modals on background click
window.addEventListener('click', (e) => {
    if (e.target.id === 'productModal') closeProductModal();
    if (e.target.id === 'cartModal') closeCartModal();
    if (e.target.id === 'favoritesModal') closeFavoritesModal();
    if (e.target.id === 'profileModal') closeProfileModal();
    if (e.target.id === 'notificationsModal') closeNotificationsModal();
    if (e.target.id === 'checkoutModal') closeCheckoutModal();
});

// Add smooth scroll animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);