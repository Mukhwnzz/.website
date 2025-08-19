document.addEventListener('DOMContentLoaded', function () {
    console.log('Script loaded! Looking for slide-in elements...');

    const elements = document.querySelectorAll('#slide-in');
    console.log(`Found ${elements.length} elements to animate`);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                console.log('Activated:', entry.target.id);
            } else {
                entry.target.classList.remove('active');
                console.log('Deactivated:', entry.target.id);
            }
        });
    }, {
        threshold: 0.25,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        observer.observe(element);
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const cardList = document.querySelector('.card-list');
    const cards = document.querySelectorAll('.card-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentIndex = 0;
    const cardCount = cards.length;
    
    function updateSlider() {
        const cardWidth = cards[0].offsetWidth;
        const gap = parseInt(window.getComputedStyle(cardList).gap) || 20;
        const offset = currentIndex * (cardWidth + gap);
        
        cardList.style.transform = `translateX(-${offset}px)`;
        
        // Disable buttons at boundaries
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= cardCount - getVisibleCards();
    }
    
    function getVisibleCards() {
        const containerWidth = document.querySelector('.card-wrapper').offsetWidth;
        const cardWidth = cards[0].offsetWidth;
        const gap = parseInt(window.getComputedStyle(cardList).gap) || 20;
        return Math.floor(containerWidth / (cardWidth + gap));
    }
    
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        const visibleCards = getVisibleCards();
        if (currentIndex < cardCount - visibleCards) {
            currentIndex++;
            updateSlider();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        updateSlider();
    });
    
    // Initialize slider
    updateSlider();
});

    // Mobile menu toggle functionality
    document.addEventListener('DOMContentLoaded', function() {
        // You can add mobile menu toggle logic here
        // Newsletter form submission
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Thank you for subscribing!');
                this.reset();
            });
        }
        
        // Initialize any sliders (testimonials, collections)
    });

// DOM elements
const btnToRegister = document.getElementById("loginButtonRegister");
const btnToLogin = document.getElementById("loginButtonAccess");

// Toggle to Register view
btnToRegister.addEventListener("click", () => {
  (document.querySelector(".login__access")).style.display = "none";
  (document.querySelector(".login__register")).style.display = "block";
});

// Toggle to Login view
btnToLogin.addEventListener("click", () => {
  (document.querySelector(".login__register")).style.display = "none";
  (document.querySelector(".login__access")).style.display = "block";
});

// Set initial state on load
window.addEventListener("DOMContentLoaded", () => {
  (document.querySelector(".login__access")).style.display = "block";
  (document.querySelector(".login__register")).style.display = "none";
});
// Cart functionality
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cartItems')) || [];
        this.updateCartCount();
    }
    
    addItem(product) {
        // Check if product already exists in cart
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({...product, quantity: 1});
        }
        
        this.saveCart();
        this.updateCartCount();
        this.showNotification(`${product.name} added to cart!`);
    }
    
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
    }
    
    updateQuantity(productId, newQuantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveCart();
            }
        }
    }
    
    getTotalCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    
    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    saveCart() {
        localStorage.setItem('cartItems', JSON.stringify(this.items));
    }
    
    updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        const totalCount = this.getTotalCount();
        
        cartCountElements.forEach(element => {
            element.textContent = totalCount;
        });
    }
    
    showNotification(message) {
        const notification = document.getElementById('cartNotification');
        const notificationText = notification.querySelector('.notification-text');
        
        notificationText.textContent = message;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Add event listeners to Add to Cart buttons
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.cartbutton');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = {
                id: this.dataset.id,
                name: this.dataset.name,
                price: parseFloat(this.dataset.price)
            };
            
            cart.addItem(product);
            
            // Button feedback animation
            this.textContent = 'Added!';
            this.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.backgroundColor = '';
            }, 2000);
        });
    });
});