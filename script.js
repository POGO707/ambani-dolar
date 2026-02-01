// Billionaire Spending Simulator - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Game State
    const gameState = {
        balance: 250000000000,
        originalBalance: 250000000000,
        items: [],
        cart: {},
        totalSpent: 0,
        totalItems: 0,
        totalUniqueItems: 0,
        soundEnabled: true,
        theme: 'light',
        currentBillionaire: 'elon',
        dailyChallenge: {
            title: 'Buy 10 Private Jets',
            target: 10,
            current: 0,
            completed: false,
            reward: 5000000000
        },
        leaderboard: [],
        userData: {
            name: 'Guest',
            avatar: 'G',
            progress: {}
        }
    };

    // Sound Elements
    const purchaseSound = document.getElementById('purchase-sound');
    const cashSound = document.getElementById('cash-sound');
    const errorSound = document.getElementById('error-sound');

    // Items Database
    const itemsDatabase = [
        {
            id: 'iphone',
            name: 'iPhone 15 Pro Max',
            description: 'Latest iPhone with titanium finish',
            price: 1200,
            category: 'tech',
            icon: 'fas fa-mobile-alt',
            featured: false
        },
        {
            id: 'macbook',
            name: 'MacBook Pro',
            description: '16-inch with M3 Max chip',
            price: 3500,
            category: 'tech',
            icon: 'fas fa-laptop',
            featured: false
        },
        {
            id: 'tesla',
            name: 'Tesla Model S Plaid',
            description: '0-60 mph in 1.99 seconds',
            price: 120000,
            category: 'vehicles',
            icon: 'fas fa-car',
            featured: true
        },
        {
            id: 'private-jet',
            name: 'Gulfstream G700',
            description: 'Ultra-long range private jet',
            price: 78000000,
            category: 'vehicles',
            icon: 'fas fa-plane',
            featured: true
        },
        {
            id: 'yacht',
            name: 'Super Yacht',
            description: '200ft luxury yacht with helipad',
            price: 250000000,
            category: 'luxury',
            icon: 'fas fa-ship',
            featured: true
        },
        {
            id: 'mansion',
            name: 'Beverly Hills Mansion',
            description: '30,000 sq ft with 12 bedrooms',
            price: 65000000,
            category: 'properties',
            icon: 'fas fa-home',
            featured: false
        },
        {
            id: 'island',
            name: 'Private Island',
            description: '100-acre tropical paradise',
            price: 25000000,
            category: 'properties',
            icon: 'fas fa-umbrella-beach',
            featured: true
        },
        {
            id: 'skyscraper',
            name: 'Downtown Skyscraper',
            description: '80-story office building',
            price: 900000000,
            category: 'properties',
            icon: 'fas fa-building',
            featured: false
        },
        {
            id: 'rocket',
            name: 'SpaceX Starship',
            description: 'Fully reusable orbital rocket',
            price: 50000000,
            category: 'crazy',
            icon: 'fas fa-rocket',
            featured: true
        },
        {
            id: 'country',
            name: 'Small Country',
            description: 'Purchase a small sovereign nation',
            price: 10000000000,
            category: 'crazy',
            icon: 'fas fa-globe-americas',
            featured: true
        },
        {
            id: 'planet',
            name: 'Exoplanet',
            description: 'Buy naming rights to a distant planet',
            price: 5000000000,
            category: 'crazy',
            icon: 'fas fa-globe',
            featured: false
        },
        {
            id: 'football-team',
            name: 'Football Team',
            description: 'Own an NFL franchise',
            price: 4500000000,
            category: 'luxury',
            icon: 'fas fa-football-ball',
            featured: false
        },
        {
            id: 'mona-lisa',
            name: 'Mona Lisa',
            description: 'The famous Leonardo da Vinci painting',
            price: 860000000,
            category: 'luxury',
            icon: 'fas fa-paint-brush',
            featured: true
        },
        {
            id: 'diamond',
            name: 'Perfect Diamond',
            description: '100-carat flawless white diamond',
            price: 50000000,
            category: 'luxury',
            icon: 'fas fa-gem',
            featured: false
        },
        {
            id: 'submarine',
            name: 'Private Submarine',
            description: 'Explore the ocean depths in luxury',
            price: 80000000,
            category: 'vehicles',
            icon: 'fas fa-water',
            featured: false
        },
        {
            id: 'helicopter',
            name: 'Luxury Helicopter',
            description: 'Sikorsky S-76D VIP configuration',
            price: 15000000,
            category: 'vehicles',
            icon: 'fas fa-helicopter',
            featured: false
        }
    ];

    // Billionaire Data
    const billionaires = {
        elon: {
            name: 'Elon Musk',
            balance: 250000000000,
            color: '#00d4ff',
            icon: 'fas fa-rocket'
        },
        jeff: {
            name: 'Jeff Bezos',
            balance: 180000000000,
            color: '#ff9900',
            icon: 'fas fa-shopping-bag'
        },
        bill: {
            name: 'Bill Gates',
            balance: 120000000000,
            color: '#737373',
            icon: 'fas fa-laptop-code'
        },
        random: {
            name: 'Random Billionaire',
            balance: 100000000000,
            color: '#ff0080',
            icon: 'fas fa-random'
        }
    };

    // Reaction Messages
    const reactionMessages = [
        "Nice start! Keep spending! 💸",
        "Wow, you're on a shopping spree! 🛍️",
        "Is that all you've got? Spend more! 💰",
        "Living the billionaire lifestyle! ✨",
        "You're burning through cash! 🔥",
        "Save some for the rest of us! 😂",
        "The ultimate shopping cart! 🛒",
        "Money is no object! 💎",
        "You're unstoppable! 🚀",
        "The banks are calling! 📞"
    ];

    // Initialize the game
    function initGame() {
        loadFromLocalStorage();
        setupEventListeners();
        renderItems();
        updateUI();
        updateLeaderboard();
        loadAdSense();
    }

    // Load game state from localStorage
    function loadFromLocalStorage() {
        const savedState = localStorage.getItem('billionaireGameState');
        if (savedState) {
            const parsed = JSON.parse(savedState);
            Object.assign(gameState, parsed);
            updateTheme(gameState.theme);
        }
    }

    // Save game state to localStorage
    function saveToLocalStorage() {
        localStorage.setItem('billionaireGameState', JSON.stringify(gameState));
    }

    // Setup event listeners
    function setupEventListeners() {
        // Billionaire selection
        document.querySelectorAll('.billionaire-card').forEach(card => {
            card.addEventListener('click', () => selectBillionaire(card.dataset.billionaire));
        });

        // Theme toggle
        document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

        // Sound toggle
        document.getElementById('sound-toggle').addEventListener('click', toggleSound);

        // Share button
        document.getElementById('share-btn').addEventListener('click', openShareModal);
        document.querySelectorAll('#modal-share-fb, #share-facebook').forEach(btn => {
            btn.addEventListener('click', () => shareOnFacebook());
        });
        document.querySelectorAll('#modal-share-tw, #share-twitter').forEach(btn => {
            btn.addEventListener('click', () => shareOnTwitter());
        });
        document.querySelectorAll('#modal-share-wa, #share-whatsapp').forEach(btn => {
            btn.addEventListener('click', () => shareOnWhatsApp());
        });
        document.getElementById('copy-link').addEventListener('click', copyShareLink);

        // Reset button
        document.getElementById('reset-btn').addEventListener('click', resetGame);

        // Login button
        document.getElementById('login-btn').addEventListener('click', openLoginModal);
        document.getElementById('continue-guest').addEventListener('click', closeLoginModal);
        document.getElementById('google-login').addEventListener('click', () => loginWithGoogle());
        document.getElementById('facebook-login').addEventListener('click', () => loginWithFacebook());

        // Screenshot button
        document.getElementById('screenshot-btn').addEventListener('click', generateScreenshot);

        // Category filters
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => filterItems(btn.dataset.category));
        });

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => closeAllModals());
        });

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // Challenge claim button
        document.getElementById('claim-challenge').addEventListener('click', claimChallengeReward);

        // Leaderboard refresh
        document.getElementById('refresh-leaderboard').addEventListener('click', updateLeaderboard);

        // Footer links
        document.getElementById('privacy-link').addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Privacy policy page coming soon!');
        });

        document.getElementById('terms-link').addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Terms of service page coming soon!');
        });

        document.getElementById('contact-link').addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Contact page coming soon!');
        });
    }

    // Select billionaire
    function selectBillionaire(billionaireId) {
        gameState.currentBillionaire = billionaireId;
        gameState.balance = billionaires[billionaireId].balance;
        gameState.originalBalance = gameState.balance;
        
        // Update UI
        document.querySelectorAll('.billionaire-card').forEach(card => {
            card.classList.remove('selected');
        });
        document.querySelector(`[data-billionaire="${billionaireId}"]`).classList.add('selected');
        
        updateUI();
        saveToLocalStorage();
        showToast(`Now playing as ${billionaires[billionaireId].name}!`);
    }

    // Toggle theme
    function toggleTheme() {
        gameState.theme = gameState.theme === 'light' ? 'dark' : 'light';
        updateTheme(gameState.theme);
        saveToLocalStorage();
        
        const icon = document.querySelector('#theme-toggle i');
        icon.className = gameState.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    function updateTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.body.classList.toggle('dark-mode', theme === 'dark');
    }

    // Toggle sound
    function toggleSound() {
        gameState.soundEnabled = !gameState.soundEnabled;
        const icon = document.querySelector('#sound-toggle i');
        icon.className = gameState.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
        showToast(gameState.soundEnabled ? 'Sound enabled' : 'Sound muted');
        saveToLocalStorage();
    }

    // Play sound
    function playSound(sound) {
        if (!gameState.soundEnabled) return;
        
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Sound play failed:', e));
    }

    // Render items
    function renderItems() {
        const grid = document.getElementById('items-grid');
        grid.innerHTML = '';
        
        itemsDatabase.forEach(item => {
            const quantity = gameState.cart[item.id] || 0;
            const itemTotal = item.price * quantity;
            const canAfford = gameState.balance >= item.price;
            
            const itemElement = document.createElement('div');
            itemElement.className = `item-card ${item.featured ? 'featured' : ''}`;
            itemElement.dataset.category = item.category;
            itemElement.innerHTML = `
                <div class="item-icon">
                    <i class="${item.icon}"></i>
                </div>
                <div class="item-info">
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-description">${item.description}</p>
                    <div class="item-price">$${formatNumber(item.price)}</div>
                </div>
                <div class="item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <div class="quantity-display">${quantity}</div>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="btn-buy" data-id="${item.id}" ${!canAfford ? 'disabled' : ''}>
                        BUY
                    </button>
                </div>
                ${quantity > 0 ? `<div class="item-owned">Owned: ${quantity}</div>` : ''}
            `;
            
            grid.appendChild(itemElement);
        });
        
        // Add event listeners to item buttons
        document.querySelectorAll('.btn-buy').forEach(btn => {
            btn.addEventListener('click', () => buyItem(btn.dataset.id));
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', () => addQuantity(btn.dataset.id));
        });
        
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', () => removeQuantity(btn.dataset.id));
        });
    }

    // Buy item
    function buyItem(itemId) {
        const item = itemsDatabase.find(i => i.id === itemId);
        if (!item) return;
        
        if (gameState.balance < item.price) {
            playSound(errorSound);
            showToast('Insufficient funds!', 'error');
            return;
        }
        
        // Check if we should show ad
        if (Math.random() < 0.2 && gameState.totalItems % 5 === 0) {
            showAdModal(() => completePurchase(item));
        } else {
            completePurchase(item);
        }
    }

    // Complete purchase
    function completePurchase(item) {
        gameState.balance -= item.price;
        gameState.totalSpent += item.price;
        gameState.totalItems++;
        
        if (!gameState.cart[item.id]) {
            gameState.cart[item.id] = 0;
            gameState.totalUniqueItems++;
        }
        
        gameState.cart[item.id]++;
        
        // Update daily challenge
        if (item.name.includes('Private Jet')) {
            gameState.dailyChallenge.current++;
            if (gameState.dailyChallenge.current >= gameState.dailyChallenge.target && !gameState.dailyChallenge.completed) {
                gameState.dailyChallenge.completed = true;
                showToast('Daily challenge completed! Claim your reward!');
            }
        }
        
        // Play sound and show reaction
        playSound(purchaseSound);
        showRandomReaction();
        
        // Update UI
        updateUI();
        renderItems();
        saveToLocalStorage();
        
        // Show success message
        showToast(`Purchased ${item.name} for $${formatNumber(item.price)}!`);
        
        // Add to leaderboard
        updateUserScore();
    }

    // Add quantity
    function addQuantity(itemId) {
        const item = itemsDatabase.find(i => i.id === itemId);
        if (!item || gameState.balance < item.price) return;
        
        buyItem(itemId);
    }

    // Remove quantity
    function removeQuantity(itemId) {
        if (!gameState.cart[itemId] || gameState.cart[itemId] <= 0) return;
        
        const item = itemsDatabase.find(i => i.id === itemId);
        if (!item) return;
        
        gameState.balance += item.price;
        gameState.totalSpent -= item.price;
        gameState.totalItems--;
        gameState.cart[itemId]--;
        
        if (gameState.cart[itemId] === 0) {
            delete gameState.cart[itemId];
            gameState.totalUniqueItems--;
        }
        
        updateUI();
        renderItems();
        saveToLocalStorage();
        showToast(`Returned ${item.name} for $${formatNumber(item.price)}`);
    }

    // Filter items by category
    function filterItems(category) {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });
        
        document.querySelectorAll('.item-card').forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Update UI
    function updateUI() {
        // Update balance
        document.getElementById('balance').innerHTML = `$<span class="balance-number">${formatNumber(gameState.balance)}</span>`;
        
        // Update progress bar
        const spentPercentage = ((gameState.originalBalance - gameState.balance) / gameState.originalBalance) * 100;
        document.getElementById('progress-fill').style.width = `${spentPercentage}%`;
        document.getElementById('spent-amount').textContent = `$${formatNumber(gameState.totalSpent)}`;
        document.getElementById('total-amount').textContent = `$${formatNumber(gameState.originalBalance)}`;
        
        // Update stats
        document.getElementById('total-items').textContent = gameState.totalItems;
        document.getElementById('total-unique').textContent = gameState.totalUniqueItems;
        document.getElementById('completion').textContent = `${Math.round(spentPercentage)}%`;
        
        // Update cart
        updateCart();
        
        // Update challenge
        updateChallenge();
        
        // Update share preview
        updateSharePreview();
    }

    // Update cart
    function updateCart() {
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        
        if (Object.keys(gameState.cart).length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Your cart is empty</p>
                    <p>Start buying items!</p>
                </div>
            `;
            cartTotal.textContent = '$0';
            return;
        }
        
        let cartHTML = '';
        let total = 0;
        
        for (const [itemId, quantity] of Object.entries(gameState.cart)) {
            const item = itemsDatabase.find(i => i.id === itemId);
            if (!item) continue;
            
            const itemTotal = item.price * quantity;
            total += itemTotal;
            
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-icon">
                            <i class="${item.icon}"></i>
                        </div>
                        <div>
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-quantity">Qty: ${quantity}</div>
                        </div>
                    </div>
                    <div class="cart-item-total">$${formatNumber(itemTotal)}</div>
                </div>
            `;
        }
        
        cartItems.innerHTML = cartHTML;
        cartTotal.textContent = `$${formatNumber(total)}`;
    }

    // Update challenge
    function updateChallenge() {
        const challenge = gameState.dailyChallenge;
        document.getElementById('challenge-title').textContent = challenge.title;
        document.getElementById('challenge-current').textContent = challenge.current;
        document.getElementById('challenge-target').textContent = challenge.target;
        document.getElementById('challenge-progress').style.width = `${(challenge.current / challenge.target) * 100}%`;
        
        const claimBtn = document.getElementById('claim-challenge');
        if (challenge.completed) {
            claimBtn.disabled = false;
            claimBtn.textContent = 'Claim Reward!';
        } else {
            claimBtn.disabled = true;
            claimBtn.textContent = 'In Progress';
        }
    }

    // Claim challenge reward
    function claimChallengeReward() {
        if (!gameState.dailyChallenge.completed) return;
        
        gameState.balance += gameState.dailyChallenge.reward;
        gameState.originalBalance += gameState.dailyChallenge.reward;
        
        playSound(cashSound);
        showToast(`Claimed $${formatNumber(gameState.dailyChallenge.reward)} reward!`);
        
        // Reset challenge
        gameState.dailyChallenge = {
            title: 'Buy 10 Private Jets',
            target: 10,
            current: 0,
            completed: false,
            reward: 5000000000
        };
        
        updateUI();
        saveToLocalStorage();
    }

    // Show random reaction
    function showRandomReaction() {
        const reaction = reactionMessages[Math.floor(Math.random() * reactionMessages.length)];
        const reactionElement = document.getElementById('reaction-message');
        
        reactionElement.querySelector('.reaction-text').textContent = reaction;
        reactionElement.classList.add('pulse');
        
        setTimeout(() => {
            reactionElement.classList.remove('pulse');
        }, 500);
    }

    // Reset game
    function resetGame() {
        if (!confirm('Are you sure you want to reset your game? All progress will be lost.')) {
            return;
        }
        
        gameState.balance = gameState.originalBalance;
        gameState.cart = {};
        gameState.totalSpent = 0;
        gameState.totalItems = 0;
        gameState.totalUniqueItems = 0;
        
        updateUI();
        renderItems();
        saveToLocalStorage();
        showToast('Game reset successfully!');
    }

    // Share functionality
    function openShareModal() {
        updateSharePreview();
        document.getElementById('share-modal').classList.add('active');
    }

    function updateSharePreview() {
        document.getElementById('preview-balance').textContent = `$${formatNumber(gameState.totalSpent)}`;
        document.getElementById('preview-items').textContent = gameState.totalItems;
        document.getElementById('preview-unique').textContent = gameState.totalUniqueItems;
        
        const shareText = `I just spent $${formatNumber(gameState.totalSpent)} as a billionaire! Can you spend it all? Try it now!`;
        document.getElementById('share-text').value = shareText;
    }

    function shareOnFacebook() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`I spent $${formatNumber(gameState.totalSpent)} as a billionaire! Can you beat me?`);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
        showToast('Sharing to Facebook...');
    }

    function shareOnTwitter() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`I spent $${formatNumber(gameState.totalSpent)} as a billionaire! 💸 Try to beat me: ${url}`);
        window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
        showToast('Sharing to Twitter...');
    }

    function shareOnWhatsApp() {
        const text = encodeURIComponent(`I spent $${formatNumber(gameState.totalSpent)} as a billionaire! Can you spend more? ${window.location.href}`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
        showToast('Sharing to WhatsApp...');
    }

    function copyShareLink() {
        const textArea = document.getElementById('share-text');
        textArea.select();
        document.execCommand('copy');
        showToast('Share text copied to clipboard!');
    }

    // Login functionality
    function openLoginModal() {
        document.getElementById('login-modal').classList.add('active');
    }

    function closeLoginModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    function closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    function loginWithGoogle() {
        showToast('Google login coming soon! For now, continue as guest.');
        closeLoginModal();
    }

    function loginWithFacebook() {
        showToast('Facebook login coming soon! For now, continue as guest.');
        closeLoginModal();
    }

    // Ad functionality
    function showAdModal(callback) {
        const modal = document.getElementById('ad-modal');
        modal.classList.add('active');
        
        let countdown = 5;
        const countdownElement = document.getElementById('countdown');
        const countdownText = document.getElementById('countdown-text');
        
        const interval = setInterval(() => {
            countdown--;
            countdownElement.textContent = countdown;
            countdownText.textContent = countdown;
            
            if (countdown <= 0) {
                clearInterval(interval);
                skipAd();
            }
        }, 1000);
        
        document.getElementById('skip-ad').addEventListener('click', skipAd);
        document.getElementById('watch-ad').addEventListener('click', watchAd);
        
        function skipAd() {
            clearInterval(interval);
            modal.classList.remove('active');
            if (callback) callback();
        }
        
        function watchAd() {
            clearInterval(interval);
            modal.classList.remove('active');
            // Simulate watching ad
            showToast('Thanks for watching! Bonus money added!');
            gameState.balance += 1000000000;
            updateUI();
            if (callback) callback();
        }
    }

    // Generate screenshot
    function generateScreenshot() {
        showToast('Screenshot generated! Check your downloads.');
        // In a real implementation, use html2canvas library
        // For now, we'll simulate it
        const screenshotData = {
            balance: gameState.balance,
            spent: gameState.totalSpent,
            items: gameState.totalItems,
            unique: gameState.totalUniqueItems,
            date: new Date().toLocaleDateString()
        };
        
        console.log('Screenshot data:', screenshotData);
        // Actual implementation would use: html2canvas(document.body).then(canvas => {...});
    }

    // Leaderboard functionality
    function updateLeaderboard() {
        // For now, generate mock leaderboard data
        const mockLeaderboard = [
            { name: 'Elon Musk', avatar: 'E', score: 249500000000 },
            { name: 'Jeff Bezos', avatar: 'J', score: 179800000000 },
            { name: 'Bill Gates', avatar: 'B', score: 119900000000 },
            { name: 'Mark Z.', avatar: 'M', score: 99900000000 },
            { name: 'Warren B.', avatar: 'W', score: 85000000000 },
            { name: 'You', avatar: 'G', score: gameState.totalSpent }
        ].sort((a, b) => b.score - a.score);
        
        const leaderboardContent = document.getElementById('leaderboard-content');
        leaderboardContent.innerHTML = '';
        
        mockLeaderboard.forEach((player, index) => {
            const entry = document.createElement('div');
            entry.className = `leaderboard-entry rank-${index + 1}`;
            entry.innerHTML = `
                <div class="rank">${index + 1}</div>
                <div class="player">
                    <div class="player-info">
                        <div class="player-avatar">${player.avatar}</div>
                        <div class="player-name">${player.name}</div>
                    </div>
                </div>
                <div class="score">$${formatNumber(player.score)}</div>
            `;
            leaderboardContent.appendChild(entry);
        });
        
        gameState.leaderboard = mockLeaderboard;
    }

    function updateUserScore() {
        // In a real implementation, this would update the server
        saveToLocalStorage();
    }

    // Utility functions
    function formatNumber(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1) + 'B';
        } else if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toLocaleString();
    }

    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Load AdSense
    function loadAdSense() {
        // AdSense is loaded in the head
        // This function can be used for additional ad setup
        console.log('AdSense loaded');
    }

    // Initialize the game
    initGame();
});
