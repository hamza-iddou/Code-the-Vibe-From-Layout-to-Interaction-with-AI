const products = [
    {
        id: 1,
        name: "Wireless Pro Headphones",
        description: "Premium noise-cancelling wireless headphones with exceptional sound quality and 30-hour battery life.",
        price: 299.99,
        features: ["Active Noise Cancellation", "30h Battery Life", "Premium Sound", "Wireless Charging"],
        icon: "🎧",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Smart Fitness Watch",
        description: "Advanced fitness tracking with heart rate monitoring, GPS, and smart notifications for your active lifestyle.",
        price: 249.99,
        features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7-day Battery"],
        icon: "⌚",
        badge: "New"
    },
    {
        id: 3,
        name: "Ultra HD Camera",
        description: "Professional 4K camera with advanced image stabilization and wireless connectivity for creators.",
        price: 599.99,
        features: ["4K Video Recording", "Image Stabilization", "Wireless Transfer", "Weather Sealed"],
        icon: "📷",
        badge: "Premium"
    }
];

const productsGrid = document.getElementById('productsGrid');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const themeText = themeToggle.querySelector('.theme-text');

function init() {
    loadProducts();
    setupEventListeners();
    applySavedTheme();
    addLoadingAnimation();
}

function loadProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card loading" data-id="${product.id}">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <div class="product-image">
                ${product.icon}
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <ul class="product-features">
                ${product.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <div class="product-price">$${product.price}</div>
            <button class="cta-button" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i>
                Add to Cart
            </button>
        </div>
    `).join('');

    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            card.classList.remove('loading');
            card.classList.add('loaded');
        });
    }, 100);
}

function setupEventListeners() {
    themeToggle.addEventListener('click', toggleTheme);
    
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'Enter') {
            const activeElement = document.activeElement;
            if (activeElement.classList.contains('cta-button')) {
                e.preventDefault();
                const productId = parseInt(activeElement.closest('.product-card').dataset.id);
                addToCart(productId);
            }
        }
    });
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    updateThemeButton(newTheme);
    saveThemePreference(newTheme);
    
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeButton(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    } else {
        themeIcon.className = 'fas fa-moon';
        themeText.textContent = 'Dark Mode';
    }
}

function saveThemePreference(theme) {
    localStorage.setItem('theme', theme);
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const button = event.target.closest('.cta-button');
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = '';
    }, 150);

    showNotification(`Added ${product.name} to cart!`);
    
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: var(--card-shadow-hover);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

function addLoadingAnimation() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

document.addEventListener('DOMContentLoaded', init);

console.log(`
🚀 Product Gallery Loaded Successfully!

Features:
✅ 3-card product showcase
✅ Light/Dark mode toggle
✅ Smooth hover animations
✅ Fade-in animations
✅ Responsive design
✅ Local storage theme persistence
✅ Interactive notifications

Enjoy exploring the gallery!
`);