// Admin Password
const ADMIN_PASSWORD = 'admin 17';
let isAdminLoggedIn = false;

// Data storage
let products = [
    { id: 1, name: 'ish uchun sichqoncha', price: 40000, description: 'mishka harqil rangga kiradi va chiroyli "mega narx 10-iyulgacha"', image: 'https://images.uzum.uz/cp1g00ffrr80f2gl3g3g/original.jpg' },
    { id: 2, name: 'SAMSUNG S26 ', price: 16495000 , description: 'Eng yangi Samsunng teknologiyasi', image: 'https://cdn21vek.by/imgproxy/large/plain/img/galleries/10345/687/10345687_9c7b3802aaa2e3f434c1b2b468ae6f15.jpg' },
    { id: 3, name: 'SMART tv artel', price: 15000000, description: 'WI-FI lik tv ', image: 'https://cdn.asaxiy.uz/asaxiy-content/product/items/desktop/96a3be3cf272e017046d1b2674a52bd32025100811385952878G2pMShoFUB.jpg.webp' },
    { id: 4, name: 'Smart Watch', price: 62000, description: 'Qo\'lda zo\'r turadi chiroyli', image: 'https://ir.ozone.ru/s3/multimedia-u/6887668386.jpg' },
    { id: 5, name: 'Tablet Plus', price: 2740000, description: '10 inch LCD displeyi tablet', image: 'https://img.positronica.ru/items/2083907_v13_b.webp' },
    { id: 6, name: 'Gaming mouse', price: 450000, description: 'O\'yinlar uchun maxsus sichqoncha va harqil rangga kiradi', image: 'https://avatars.mds.yandex.net/get-mpic/13218104/2a000001955cbca318251be3307f22e903fc/orig' }
];

let cart = [];
let orders = [];
let nextProductId = 7;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    loadCartFromStorage();
    loadProductsFromStorage();
    loadOrdersFromStorage();
    showSection('home');
});

// Section Management
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    closeCart();
}

// Admin Login
function showAdminLogin() {
    document.getElementById('adminLoginModal').classList.add('show');
}

function closeAdminLogin() {
    document.getElementById('adminLoginModal').classList.remove('show');
}

function checkAdminPassword() {
    const password = document.getElementById('adminPassword').value;
    if (password === ADMIN_PASSWORD) {
        isAdminLoggedIn = true;
        closeAdminLogin();
        document.getElementById('adminPanel').classList.remove('hidden');
        document.getElementById('adminPassword').value = '';
        displayAdminProducts();
        displayAdminOrders();
        updateStats();
        showAdminTab('products');
        showToast('✅ Admin panelga xush kelibsiz!');
    } else {
        document.getElementById('adminError').textContent = '❌ Parol noto\'g\'ri! "admin 17" yozing';
        document.getElementById('adminPassword').value = '';
    }
}

function logoutAdmin() {
    isAdminLoggedIn = false;
    document.getElementById('adminPanel').classList.add('hidden');
    document.getElementById('adminError').textContent = '';
    showSection('home');
    showToast('👋 Admin paneldan chiqtingiz');
}

// Admin Tab Management
function showAdminTab(tabName) {
    const contents = document.querySelectorAll('.admin-tab-content');
    const buttons = document.querySelectorAll('.admin-tab');
    
    contents.forEach(content => content.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');
}

// Products Management
function displayProducts() {
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = '';
    
    if (products.length === 0) {
        productsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: white; padding: 40px;">Mahsulotlar yo\'q</p>';
        return;
    }
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-box" style="font-size: 60px; color: white;"></i>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)} so'm</p>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                        🛒 Karzinkaga
                    </button>
                </div>
            </div>
        `;
        productsList.appendChild(productCard);
    });
}

function displayAdminProducts() {
    const list = document.getElementById('adminProductList');
    list.innerHTML = '';
    
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${formatPrice(product.price)} so'm</td>
            <td>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i> O'chirish
                </button>
            </td>
        `;
        list.appendChild(row);
    });
}

function addProduct() {
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value;
    const image = document.getElementById('productImage').value;

    if (!name || !price || !description) {
        showToast('⚠️ Barcha maydonlarni to\'ldiring!');
        return;
    }

    const newProduct = {
        id: nextProductId++,
        name: name,
        price: price,
        description: description,
        image: image
    };

    products.push(newProduct);
    saveProductsToStorage();
    
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('productImage').value = '';

    displayProducts();
    displayAdminProducts();
    updateStats();
    showToast('✅ Mahsulot muvaffaqiyatli qo\'shildi!');
}

function deleteProduct(id) {
    if (confirm('Haqiqatan ham o\'chirib tashlamoqchimisiz?')) {
        products = products.filter(p => p.id !== id);
        saveProductsToStorage();
        displayProducts();
        displayAdminProducts();
        updateStats();
        showToast('✅ Mahsulot o\'chirildi!');
    }
}

// Shopping Cart
function addToCart(productId, productName, productPrice) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    displayCart();
    updateCartCount();
    showToast(`✅ ${productName} karzinkaga qo'shildi!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    displayCart();
    updateCartCount();
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">Karzinka bo\'sh</p>';
        return;
    }

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <h4>${item.name}</h4>
            <p>${formatPrice(item.price)} so'm</p>
            <p><strong>Miqdor:</strong> ${item.quantity}</p>
            <p><strong>Jami:</strong> ${formatPrice(item.price * item.quantity)} so'm</p>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i> O'chirish
            </button>
        `;
        cartItems.appendChild(div);
    });

    updateTotalPrice();
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = total;
}

function updateTotalPrice() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('totalPrice').textContent = formatPrice(total) + ' so\'m';
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('hidden');
    if (!cartSidebar.classList.contains('hidden')) {
        displayCart();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('❌ Karzinka bo\'sh!');
        return;
    }
    document.getElementById('checkoutModal').classList.add('show');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('show');
}

function processOrder(event) {
    event.preventDefault();
    
    const inputs = event.target.querySelectorAll('input, textarea');
    const customerName = inputs[0].value;
    const phone = inputs[1].value;
    const email = inputs[2].value;
    const address = inputs[3].value;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = {
        id: 'ORD-' + Date.now(),
        items: [...cart],
        total: total,
        customerName: customerName,
        phone: phone,
        email: email,
        address: address,
        date: new Date().toLocaleString('uz-UZ'),
        status: 'Yangi'
    };

    orders.push(order);
    saveOrdersToStorage();
    
    cart = [];
    saveCartToStorage();
    
    displayCart();
    updateCartCount();
    updateTotalPrice();
    closeCheckout();
    closeCart();
    
    showToast('✅ Buyurtma qabul qilindi! #' + order.id);
    
    if (isAdminLoggedIn) {
        displayAdminOrders();
        updateStats();
    }

    event.target.reset();
}

// Admin Orders Management
function displayAdminOrders() {
    const list = document.getElementById('adminOrdersList');
    list.innerHTML = '';
    
    if (orders.length === 0) {
        list.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #999;">Buyurtma yo\'q</td></tr>';
        return;
    }
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td><strong>${order.customerName}</strong></td>
            <td>${order.phone}</td>
            <td>${order.address}</td>
            <td>${formatPrice(order.total)} so'm</td>
            <td>${order.date}</td>
        `;
        list.appendChild(row);
    });
}

// Search Orders by ID or Name
function searchOrder() {
    const searchInput = document.getElementById('searchOrderInput').value.toLowerCase();
    const resultsContainer = document.getElementById('searchOrderResults');
    resultsContainer.innerHTML = '';
    
    if (!searchInput) {
        resultsContainer.innerHTML = '<p style="color: #999; text-align: center;">Qidiruv uchun ID yoki ismni kiriting...</p>';
        return;
    }
    
    const results = orders.filter(order => 
        order.id.toLowerCase().includes(searchInput) || 
        order.customerName.toLowerCase().includes(searchInput)
    );
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p style="color: #ff4444; text-align: center;">❌ Buyurtma topilmadi!</p>';
        return;
    }
    
    results.forEach(order => {
        const resultDiv = document.createElement('div');
        resultDiv.className = 'result-item';
        resultDiv.innerHTML = `
            <h4>📦 Buyurtma: ${order.id}</h4>
            <p><strong>👤 Mijoz Ismi:</strong> ${order.customerName}</p>
            <p><strong>📱 Telefon Raqami:</strong> ${order.phone}</p>
            <p><strong>📧 Email:</strong> ${order.email}</p>
            <p><strong>📍 Manzil:</strong> ${order.address}</p>
            <p><strong>💰 Summa:</strong> ${formatPrice(order.total)} so'm</p>
            <p><strong>📅 Sana:</strong> ${order.date}</p>
            <p><strong>📊 Holati:</strong> <span style="color: #667eea;">${order.status}</span></p>
            <hr>
            <h5>Mahsulotlar:</h5>
            <ul style="list-style: none; padding: 0;">
                ${order.items.map(item => `
                    <li style="padding: 5px 0; border-bottom: 1px solid #f0f0f0;">
                        • ${item.name} × ${item.quantity} = ${formatPrice(item.price * item.quantity)} so'm
                    </li>
                `).join('')}
            </ul>
        `;
        resultsContainer.appendChild(resultDiv);
    });
}

// Search Products
function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const resultsContainer = document.getElementById('searchResults');
    const productsList = document.getElementById('productsList');
    
    if (!searchInput) {
        resultsContainer.innerHTML = '';
        displayProducts();
        return;
    }
    
    const results = products.filter(p => 
        p.name.toLowerCase().includes(searchInput) ||
        p.description.toLowerCase().includes(searchInput)
    );
    
    productsList.innerHTML = '';
    
    if (results.length === 0) {
        productsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: white;">Mahsulot topilmadi :(</p>';
        return;
    }
    
    results.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-box" style="font-size: 60px; color: white;"></i>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)} so'm</p>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                        🛒 Karzinkaga
                    </button>
                </div>
            </div>
        `;
        productsList.appendChild(card);
    });
}

// Sort Products
function sortProducts() {
    const sortValue = document.getElementById('sortBy').value;
    
    if (sortValue === 'latest') {
        products.sort((a, b) => b.id - a.id);
    } else if (sortValue === 'price-low') {
        products.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        products.sort((a, b) => b.price - a.price);
    }
    
    displayProducts();
}

// Statistics
function updateStats() {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalProducts = products.length;
    
    document.getElementById('statOrders').textContent = totalOrders;
    document.getElementById('statRevenue').textContent = formatPrice(totalRevenue) + ' so\'m';
    document.getElementById('statProducts').textContent = totalProducts;
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('uz-UZ').format(Math.round(price));
}

function showToast(message) {
    const toast = document.getElementById('toastMessage');
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function sendMessage(event) {
    event.preventDefault();
    showToast('✅ Xabar jo\'natildi! Tez orada javob beramiz.');
    event.target.reset();
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('ultimostore_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('ultimostore_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

function saveProductsToStorage() {
    localStorage.setItem('ultimostore_products', JSON.stringify(products));
}

function loadProductsFromStorage() {
    const saved = localStorage.getItem('ultimostore_products');
    if (saved) {
        products = JSON.parse(saved);
        nextProductId = Math.max(...products.map(p => p.id)) + 1;
    }
}

function saveOrdersToStorage() {
    localStorage.setItem('ultimostore_orders', JSON.stringify(orders));
}

function loadOrdersFromStorage() {
    const saved = localStorage.getItem('ultimostore_orders');
    if (saved) {
        orders = JSON.parse(saved);
    }
}

// Modal Close
window.onclick = function(event) {
    const adminModal = document.getElementById('adminLoginModal');
    const checkoutModal = document.getElementById('checkoutModal');
    
    if (event.target === adminModal) {
        adminModal.classList.remove('show');
    }
    if (event.target === checkoutModal) {
        checkoutModal.classList.remove('show');
    }
}
