// Enhanced Food Website JavaScript
// Features: Search, Favorites, Shopping Cart with localStorage persistence

document.addEventListener('DOMContentLoaded', function() {
    // Initialize localStorage data
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Menu items data
    const menuItems = [
        { id: 1, name: 'Burger', price: 4.05, image: 'image copy 3.png' },
        { id: 2, name: 'Pasta', price: 8.00, image: 'image copy 4.png' },
        { id: 3, name: 'Sandwich', price: 4.00, image: 'image copy 5.png' },
        { id: 4, name: 'Drink', price: 1.00, image: 'image copy 6.png' },
        { id: 5, name: 'Hot dogg', price: 1.05, image: 'image copy 7.png' },
        { id: 6, name: 'Pizza', price: 12.00, image: 'image copy 8.png' },
        { id: 7, name: 'Juice', price: 3.00, image: 'image copy 9.png' },
        { id: 8, name: 'Biryani', price: 8.00, image: 'image copy 10.png' },
        { id: 9, name: 'Orange', price: 5.00, image: 'image copy 11.png' },
        { id: 10, name: 'Ice cream', price: 7.00, image: 'image copy 12.png' },
        { id: 11, name: 'Lasagna', price: 10.00, image: 'image copy 13.png' },
        { id: 12, name: 'Shrimp', price: 20.00, image: 'image copy 14.png' }
    ];

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchIcon = document.getElementById('searchIcon');
    const menuCards = document.querySelectorAll('.menu_card');

    // Toggle search input
    searchIcon.addEventListener('click', function() {
        if (searchInput.style.display === 'none' || !searchInput.style.display) {
            searchInput.style.display = 'block';
            searchInput.focus();
        } else {
            searchInput.style.display = 'none';
            searchInput.value = '';
            showAllMenuItems();
        }
    });

    // Real-time search
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterMenuItems(searchTerm);
    });

    function filterMenuItems(searchTerm) {
        menuCards.forEach(card => {
            const itemName = card.querySelector('.menu_info h2').textContent.toLowerCase();
            const itemDescription = card.querySelector('.menu_info p').textContent.toLowerCase();
            
            if (itemName.includes(searchTerm) || itemDescription.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.3s ease-in';
            } else {
                card.style.display = 'none';
            }
        });
    }

    function showAllMenuItems() {
        menuCards.forEach(card => {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease-in';
        });
    }

    // Favorites functionality
    const heartIcons = document.querySelectorAll('.small_card i');
    const favoritesModal = document.getElementById('favoritesModal');
    const favoritesList = document.getElementById('favoritesList');
    const favoritesIcon = document.getElementById('favoritesIcon');

    // Initialize favorites display
    updateFavoritesDisplay();

    // Heart icon click events
    heartIcons.forEach((icon, index) => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(index);
        });
    });

    // Favorites modal events
    favoritesIcon.addEventListener('click', function() {
        favoritesModal.style.display = 'flex';
        updateFavoritesModal();
    });

    document.getElementById('closeFavorites').addEventListener('click', function() {
        favoritesModal.style.display = 'none';
    });

    function toggleFavorite(index) {
        const item = menuItems[index];
        const heartIcon = heartIcons[index];
        
        const favoriteIndex = favorites.findIndex(fav => fav.id === item.id);
        
        if (favoriteIndex === -1) {
            // Add to favorites
            favorites.push(item);
            heartIcon.style.color = '#fac031';
            heartIcon.style.transform = 'scale(1.2)';
            showToast(`${item.name} added to favorites! ❤️`);
        } else {
            // Remove from favorites
            favorites.splice(favoriteIndex, 1);
            heartIcon.style.color = '';
            heartIcon.style.transform = 'scale(1)';
            showToast(`${item.name} removed from favorites 💔`);
        }
        
        // Reset animation
        setTimeout(() => {
            heartIcon.style.transform = 'scale(1)';
        }, 200);
        
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateFavoritesDisplay();
    }

    function updateFavoritesDisplay() {
        // Update heart icons based on current favorites
        heartIcons.forEach((icon, index) => {
            const item = menuItems[index];
            const isFavorite = favorites.some(fav => fav.id === item.id);
            
            if (isFavorite) {
                icon.style.color = '#fac031';
            } else {
                icon.style.color = '';
            }
        });
    }

    function updateFavoritesModal() {
        favoritesList.innerHTML = '';
        
        if (favorites.length === 0) {
            favoritesList.innerHTML = '<p class="empty-message">No favorite items yet! ❤️ some items to see them here.</p>';
            return;
        }
        
        favorites.forEach(item => {
            const favoriteItem = document.createElement('div');
            favoriteItem.className = 'favorite-item';
            favoriteItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="favorite-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                    <button class="remove-favorite" data-id="${item.id}">Remove</button>
                </div>
            `;
            favoritesList.appendChild(favoriteItem);
        });

        // Add remove favorite event listeners
        document.querySelectorAll('.remove-favorite').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemId = parseInt(this.dataset.id);
                removeFavorite(itemId);
            });
        });
    }

    function removeFavorite(itemId) {
        const item = menuItems.find(item => item.id === itemId);
        const favoriteIndex = favorites.findIndex(fav => fav.id === itemId);
        
        if (favoriteIndex !== -1) {
            favorites.splice(favoriteIndex, 1);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            updateFavoritesDisplay();
            updateFavoritesModal();
            showToast(`${item.name} removed from favorites 💔`);
        }
    }

    // Shopping Cart functionality
    const cartModal = document.getElementById('cartModal');
    const cartIcon = document.getElementById('cartIcon');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.menu_btn');
    
    // Initialize cart display
    updateCartDisplay();

    addToCartButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const item = menuItems[index];
            addToCart(item);
        });
    });

    // Cart modal events
    cartIcon.addEventListener('click', function() {
        cartModal.style.display = 'flex';
        updateCartModal();
    });

    document.getElementById('closeCart').addEventListener('click', function() {
        cartModal.style.display = 'none';
    });

    function addToCart(item) {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
            showToast(`Added another ${item.name} to cart! 🛒`);
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
            showToast(`${item.name} added to cart! 🛒`);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
    }

    function updateCartDisplay() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartBadge = document.getElementById('cartBadge');
        
        if (cartBadge) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    function updateCartModal() {
        cartItemsList.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p class="empty-message">Your cart is empty! Add some delicious food 🛒</p>';
            cartTotal.textContent = '$0.00';
            return;
        }
        
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                    <div class="quantity-controls">
                        <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                    </div>
                    <p class="item-total">$${itemTotal.toFixed(2)}</p>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            `;
            cartItemsList.appendChild(cartItem);
        });
        
        cartTotal.textContent = `$${total.toFixed(2)}`;
        
        // Add event listeners for quantity controls and remove buttons
        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.dataset.action;
                const itemId = parseInt(this.dataset.id);
                updateCartItemQuantity(itemId, action);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemId = parseInt(this.dataset.id);
                removeCartItem(itemId);
            });
        });
    }

    function updateCartItemQuantity(itemId, action) {
        const item = cart.find(cartItem => cartItem.id === itemId);
        
        if (item) {
            if (action === 'increase') {
                item.quantity += 1;
            } else if (action === 'decrease' && item.quantity > 1) {
                item.quantity -= 1;
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
            updateCartModal();
        }
    }

    function removeCartItem(itemId) {
        const itemIndex = cart.findIndex(cartItem => cartItem.id === itemId);
        
        if (itemIndex !== -1) {
            const item = cart[itemIndex];
            cart.splice(itemIndex, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
            updateCartModal();
            showToast(`${item.name} removed from cart 🗑️`);
        }
    }

    // Toast notifications
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === favoritesModal) {
            favoritesModal.style.display = 'none';
        }
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    console.log('Enhanced Food Website loaded successfully!');
    console.log('Features: Search, Favorites, Shopping Cart with localStorage persistence');
});
