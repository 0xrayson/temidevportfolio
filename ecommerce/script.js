// Sample product data
const products = [
  {
    id: 1,
    name: "Air  Revolution",
    brand: "Nike",
    price: 129.99,
    image: "asset/images/airmax.png", // path to your asset
    category: "nike"
  },
    {
        id: 2,
        name: "Ultra Boost 22",
        brand: "Adidas",
        price: 159.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "adidas"
    },
    {
        id: 3,
        name: "Jordan Retro 4",
        brand: "Jordan",
        price: 199.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "jordan"
    },
    {
        id: 4,
        name: "Air Force 1 Low",
        brand: "Nike",
        price: 99.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "nike"
    },
    {
        id: 5,
        name: "Stan Smith Classic",
        brand: "Adidas",
        price: 89.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "adidas"
    },
    {
        id: 6,
        name: "Jordan 1 High",
        brand: "Jordan",
        price: 179.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "jordan"
    },
    {
        id: 7,
        name: "React Infinity Run",
        brand: "Nike",
        price: 149.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "nike"
    },
    {
        id: 8,
        name: "NMD R1 V2",
        brand: "Adidas",
        price: 139.99,
        image: "/placeholder.svg?height=250&width=280",
        category: "adidas"
    }
];

// Shopping cart
let cart = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartCount = document.querySelector('.cart-count');
const newsletterForm = document.querySelector('.newsletter-form');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    setupEventListeners();
    updateCartCount();
});

// Render products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">$${product.price}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
    return card;
}

// Filter products
function filterProducts(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    renderProducts(filteredProducts);
}

// Add to cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCartCount();
        showAddToCartFeedback();
    }
}

// Update cart count display
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show add to cart feedback
function showAddToCartFeedback() {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary);
        color: var(--primary-foreground);
        padding: 1rem 1.5rem;
        border-radius: var(--radius);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = 'Item added to cart!';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter products
            const category = this.getAttribute('data-filter');
            filterProducts(category);
        });
    });
    
    // Newsletter form
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            alert('Thank you for subscribing!');
            this.reset();
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Cart button click (placeholder functionality)
    document.querySelector('.cart-btn').addEventListener('click', function() {
        if (cart.length > 0) {
            const cartSummary = cart.map(item => 
                `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
            ).join('\n');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            alert(`Cart Contents:\n${cartSummary}\n\nTotal: $${total.toFixed(2)}`);
        } else {
            alert('Your cart is empty!');
        }
    });
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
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

// Category card click handlers
document.addEventListener('DOMContentLoaded', function() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Scroll to products section
            document.getElementById('products').scrollIntoView({
                behavior: 'smooth'
            });
            
            // Filter based on category (you can customize this logic)
            const categoryName = this.querySelector('h3').textContent.toLowerCase();
            let filterCategory = 'all';
            
            if (categoryName.includes('running')) {
                filterCategory = 'nike'; // Assuming Nike for running
            } else if (categoryName.includes('lifestyle')) {
                filterCategory = 'adidas'; // Assuming Adidas for lifestyle
            } else if (categoryName.includes('basketball')) {
                filterCategory = 'jordan'; // Assuming Jordan for basketball
            }
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            const targetButton = document.querySelector(`[data-filter="${filterCategory}"]`);
            if (targetButton) {
                targetButton.classList.add('active');
                filterProducts(filterCategory);
            }
        });
    });
});