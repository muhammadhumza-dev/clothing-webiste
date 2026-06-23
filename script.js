document.addEventListener("DOMContentLoaded", function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        this.querySelector('i').classList.toggle('fa-times');
        this.querySelector('i').classList.toggle('fa-bars');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Collection tabs functionality
    const collectionTabs = document.querySelectorAll('.collection-tab');
    const collectionSections = document.querySelectorAll('.collection-section');
    
    collectionTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs and sections
            collectionTabs.forEach(t => t.classList.remove('active'));
            collectionSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show corresponding section
            const collection = this.getAttribute('data-collection');
            document.getElementById(`${collection}-collection`).classList.add('active');
        });
    });
    
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            cartItems++;
            cartCount.textContent = cartItems;
            
            // Show added to cart message
            const message = document.createElement('span');
            message.textContent = 'Added to cart!';
            message.style.color = 'green';
            message.style.display = 'block';
            message.style.marginTop = '10px';
            message.style.animation = 'fadeUp 0.3s ease';
            
            this.parentNode.appendChild(message);
            
            // Remove message after 2 seconds
            setTimeout(() => {
                message.remove();
            }, 2000);
        });
    });
    
    // Quick view functionality
    const quickViewButtons = document.querySelectorAll('.quick-view');
    const quickViewModal = document.getElementById('quickViewModal');
    const quickViewImg = document.getElementById('quickViewImg');
    const quickViewTitle = document.getElementById('quickViewTitle');
    const quickViewPrice = document.getElementById('quickViewPrice');
    const quickViewDesc = document.getElementById('quickViewDesc');
    
    // Sample product data (in a real app, this would come from a database)
    const products = {
        1: {
            title: "Premium T-Shirt",
            price: "$29.99",
            desc: "High-quality cotton t-shirt with premium stitching for maximum comfort and durability."
        },
        2: {
            title: "Casual Shirt",
            price: "$34.99",
            desc: "Perfect for both casual outings and semi-formal occasions. Made with breathable fabric."
        },
        3: {
            title: "Denim Jacket",
            price: "$59.99",
            desc: "Classic denim jacket with modern fit. Features multiple pockets and premium hardware."
        },
        // Add more products as needed...
    };
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const product = products[productId];
            
            // Get the image source from the product card
            const productCard = this.closest('.product-card');
            const imgSrc = productCard.querySelector('img').getAttribute('src');
            
            // Set modal content
            quickViewImg.setAttribute('src', imgSrc);
            quickViewTitle.textContent = product.title;
            quickViewPrice.textContent = product.price;
            quickViewDesc.textContent = product.desc;
            
            // Show modal
            quickViewModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Login modal functionality
    const loginModal = document.getElementById('loginModal');
    const loginButtons = document.querySelectorAll('.user-btn, .register-link');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    loginButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Quantity controls
    const quantityMinus = document.querySelectorAll('.quantity-minus');
    const quantityPlus = document.querySelectorAll('.quantity-plus');
    const quantityInputs = document.querySelectorAll('.quantity-control input');
    
    quantityMinus.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.nextElementSibling;
            if (parseInt(input.value) > 1) {
                input.value = parseInt(input.value) - 1;
            }
        });
    });
    
    quantityPlus.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            input.value = parseInt(input.value) + 1;
        });
    });
    
    // Add to wishlist functionality
    const addToWishlistButtons = document.querySelectorAll('.add-to-wishlist');
    
    addToWishlistButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                this.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                this.innerHTML = '<i class="far fa-heart"></i>';
            }
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize animations
    const animateElements = document.querySelectorAll('.fade-up');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
});