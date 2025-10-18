(function() {
    // DOM Elements
    const userIcon = document.getElementById('userIcon');
    const sellerIcon = document.getElementById('sellerIcon');
    const cartIcon = document.getElementById('cartIcon');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const sellerRegisterModal = document.getElementById('sellerRegisterModal');
    const createServiceModal = document.getElementById('createServiceModal');
    const planPaymentModal = document.getElementById('planPaymentModal');
    const paymentModal = document.getElementById('paymentModal');
    const cartModal = document.getElementById('cartModal');
    const sellerDashboard = document.getElementById('sellerDashboard');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const showSellerRegister = document.getElementById('showSellerRegister');
    const showSellerLogin = document.getElementById('showSellerLogin');
    const customerLoginBtn = document.getElementById('customerLoginBtn');
    const sellerLoginBtn = document.getElementById('sellerLoginBtn');
    const customerLoginForm = document.getElementById('customerLoginForm');
    const sellerLoginForm = document.getElementById('sellerLoginForm');
    const createServiceBtn = document.getElementById('createServiceBtn');
    const createServiceDashboardBtn = document.getElementById('createServiceDashboardBtn');
    const upgradePlanBtn = document.getElementById('upgradePlanBtn');
    const freePlanBtn = document.getElementById('freePlanBtn');
    const basicPlanBtn = document.getElementById('basicPlanBtn');
    const proPlanBtn = document.getElementById('proPlanBtn');
    const upgradeFromLimit = document.getElementById('upgradeFromLimit');
    const servicesGrid = document.querySelector('.services-grid');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const paymentTotal = document.getElementById('paymentTotal');
    const cartCount = document.querySelector('.cart-count');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const completePayment = document.getElementById('completePayment');
    const completePlanPayment = document.getElementById('completePlanPayment');
    const createServiceForm = document.getElementById('createServiceForm');
    const planLimitWarning = document.getElementById('planLimitWarning');
    const sellerServiceList = document.getElementById('sellerServiceList');
    const currentPlan = document.getElementById('currentPlan');
    const servicesCount = document.getElementById('servicesCount');
    const servicesLimit = document.getElementById('servicesLimit');
    const paymentAccountStatus = document.getElementById('paymentAccountStatus');
    const managePaymentAccount = document.getElementById('managePaymentAccount');
    const withdrawEarnings = document.getElementById('withdrawEarnings');

    // Seller registration steps
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const sellerRegisterFormStep1 = document.getElementById('sellerRegisterFormStep1');
    const sellerRegisterFormStep2 = document.getElementById('sellerRegisterFormStep2');
    const sellerRegisterFormStep3 = document.getElementById('sellerRegisterFormStep3');
    const nextToStep2 = document.getElementById('nextToStep2');
    const nextToStep3 = document.getElementById('nextToStep3');
    const backToStep1 = document.getElementById('backToStep1');
    const backToStep2 = document.getElementById('backToStep2');
    const selectPaypal = document.getElementById('selectPaypal');
    const selectBank = document.getElementById('selectBank');
    const paypalForm = document.getElementById('paypalForm');
    const bankForm = document.getElementById('bankForm');

    // Application State
    let cart = [];
    let userType = null; // 'customer', 'seller'
    let sellerPlan = 'free'; // 'free', 'basic', 'pro'
    let sellerServices = [];
    let sellerServicesLimit = 3;
    let paymentAccountLinked = false;
    let sellerEarnings = 0;

    const popularServices = [
        {
            id: 1,
            name: "Professional Website Design",
            seller: "John Designer",
            sellerInitials: "JD",
            rating: 4.5,
            reviews: 128,
            description: "I will design a modern, responsive website that converts visitors into customers.",
            delivery: 3,
            revisions: "Unlimited",
            price: 45,
            icon: "fa-laptop-code"
        },
        {
            id: 2,
            name: "SEO Blog Articles",
            seller: "Content Writer",
            sellerInitials: "CW",
            rating: 4.0,
            reviews: 96,
            description: "I will write engaging, SEO-optimized blog articles that rank on Google.",
            delivery: 2,
            revisions: 2,
            price: 25,
            icon: "fa-pen-nib"
        },
        {
            id: 3,
            name: "YouTube Video Editing",
            seller: "Video Editor Pro",
            sellerInitials: "VE",
            rating: 5.0,
            reviews: 204,
            description: "I will edit your YouTube videos with transitions, effects, and professional color grading.",
            delivery: 5,
            revisions: 3,
            price: 60,
            icon: "fa-video"
        }
    ];

    function renderServices() {
        servicesGrid.innerHTML = '';
        popularServices.forEach(service => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'service-card';
            serviceCard.innerHTML = `
                <div class="service-img">
                    <i class="fas ${service.icon} fa-3x"></i>
                </div>
                <div class="service-info">
                    <div class="seller-info">
                        <div class="seller-avatar">${service.sellerInitials}</div>
                        <div class="seller-details">
                            <h4>${service.seller}</h4>
                            <div class="rating">
                                ${'<i class="fas fa-star"></i>'.repeat(Math.floor(service.rating))}
                                ${service.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
                                ${'<i class="far fa-star"></i>'.repeat(5 - Math.ceil(service.rating))}
                                <span>${service.rating.toFixed(1)} (${service.reviews})</span>
                            </div>
                        </div>
                    </div>
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    <div class="service-meta">
                        <span><i class="fas fa-clock"></i> ${service.delivery} Days Delivery</span>
                        <span><i class="fas fa-sync-alt"></i> ${service.revisions} Revisions</span>
                    </div>
                    <div class="service-price">
                        <span class="price">$${service.price}</span>
                        <button class="btn btn-outline add-to-cart" data-id="${service.id}" data-name="${service.name}" data-price="${service.price}">Add to Cart</button>
                    </div>
                </div>
            `;
            servicesGrid.appendChild(serviceCard);
        });
    }

    // Event Listeners
    userIcon.addEventListener('click', () => {
        loginModal.style.display = 'flex';
    });

    sellerIcon.addEventListener('click', () => {
        sellerDashboard.style.display = 'block';
        updateSellerDashboard();
    });

    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'block';
    });

    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
            sellerRegisterModal.style.display = 'none';
            createServiceModal.style.display = 'none';
            planPaymentModal.style.display = 'none';
            paymentModal.style.display = 'none';
            cartModal.style.display = 'none';
            sellerDashboard.style.display = 'none';
        });
    });

    // Login type selection
    customerLoginBtn.addEventListener('click', () => {
        customerLoginBtn.classList.add('active');
        sellerLoginBtn.classList.remove('active');
        customerLoginForm.style.display = 'block';
        sellerLoginForm.style.display = 'none';
    });

    sellerLoginBtn.addEventListener('click', () => {
        sellerLoginBtn.classList.add('active');
        customerLoginBtn.classList.remove('active');
        sellerLoginForm.style.display = 'block';
        customerLoginForm.style.display = 'none';
    });

    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none';
        registerModal.style.display = 'flex';
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.style.display = 'none';
        loginModal.style.display = 'flex';
        customerLoginBtn.click();
    });

    showSellerRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none';
        sellerRegisterModal.style.display = 'flex';
        resetSellerRegistration();
    });

    showSellerLogin.addEventListener('click', (e) => {
        e.preventDefault();
        sellerRegisterModal.style.display = 'none';
        loginModal.style.display = 'flex';
        sellerLoginBtn.click();
    });

    createServiceBtn.addEventListener('click', () => {
        if (userType === 'seller') {
            checkServiceLimit();
            createServiceModal.style.display = 'flex';
        } else {
            alert('Please login as a seller to create services');
            loginModal.style.display = 'flex';
            sellerLoginBtn.click();
        }
    });

    createServiceDashboardBtn.addEventListener('click', () => {
        checkServiceLimit();
        createServiceModal.style.display = 'flex';
        sellerDashboard.style.display = 'none';
    });

    upgradePlanBtn.addEventListener('click', () => {
        sellerDashboard.style.display = 'none';
        // Scroll to pricing section
        document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
    });

    freePlanBtn.addEventListener('click', () => {
        if (userType === 'seller') {
            sellerPlan = 'free';
            sellerServicesLimit = 3;
            updateSellerDashboard();
            alert('You are now on the Free plan. You can create up to 3 services.');
        } else {
            alert('Please register as a seller first');
            sellerRegisterModal.style.display = 'flex';
        }
    });

    basicPlanBtn.addEventListener('click', () => {
        if (userType === 'seller') {
            document.getElementById('planPaymentTitle').textContent = 'Upgrade to Basic Plan';
            document.getElementById('planPaymentAmount').textContent = '1';
            planPaymentModal.style.display = 'flex';
        } else {
            alert('Please register as a seller first');
            sellerRegisterModal.style.display = 'flex';
        }
    });

    proPlanBtn.addEventListener('click', () => {
        if (userType === 'seller') {
            document.getElementById('planPaymentTitle').textContent = 'Upgrade to Professional Plan';
            document.getElementById('planPaymentAmount').textContent = '5';
            planPaymentModal.style.display = 'flex';
        } else {
            alert('Please register as a seller first');
            sellerRegisterModal.style.display = 'flex';
        }
    });

    upgradeFromLimit.addEventListener('click', () => {
        createServiceModal.style.display = 'none';
        // Scroll to pricing section
        document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
    });

    managePaymentAccount.addEventListener('click', () => {
        alert('Payment account management would open here. In a real application, this would allow sellers to add or update their PayPal or bank account information.');
    });

    withdrawEarnings.addEventListener('click', () => {
        if (!paymentAccountLinked) {
            alert('Please link a payment account first to withdraw earnings');
            return;
        }
        if (sellerEarnings === 0) {
            alert('You have no earnings available for withdrawal');
            return;
        }
        alert(`Withdrawal request for $${sellerEarnings} has been submitted. Funds will be transferred within 3-5 business days.`);
        sellerEarnings = 0;
        updateSellerDashboard();
    });

    // Seller Registration Steps
    nextToStep2.addEventListener('click', () => {
        const name = document.getElementById('sellerRegisterName').value;
        const email = document.getElementById('sellerRegisterEmail').value;
        const password = document.getElementById('sellerRegisterPassword').value;
        const confirm = document.getElementById('sellerRegisterConfirm').value;
        const skills = document.getElementById('sellerSkills').value;

        if (!name || !email || !password || !confirm || !skills) {
            alert('Please fill in all fields');
            return;
        }

        if (password !== confirm) {
            alert('Passwords do not match');
            return;
        }

        sellerRegisterFormStep1.style.display = 'none';
        sellerRegisterFormStep2.style.display = 'block';
        step1.classList.remove('active');
        step2.classList.add('active');
    });

    nextToStep3.addEventListener('click', () => {
        const idType = document.getElementById('idType').value;
        const idNumber = document.getElementById('idNumber').value;
        const idFront = document.getElementById('idFront').value;
        const idBack = document.getElementById('idBack').value;
        const selfiePhoto = document.getElementById('selfiePhoto').value;

        if (!idType || !idNumber || !idFront || !idBack || !selfiePhoto) {
            alert('Please complete all verification steps');
            return;
        }

        // In a real app, this would upload documents to a server
        // For demo, we'll just simulate the process
        alert('Verification documents uploaded successfully. They will be reviewed within 24 hours.');

        sellerRegisterFormStep2.style.display = 'none';
        sellerRegisterFormStep3.style.display = 'block';
        step2.classList.remove('active');
        step3.classList.add('active');
    });

    backToStep1.addEventListener('click', () => {
        sellerRegisterFormStep2.style.display = 'none';
        sellerRegisterFormStep1.style.display = 'block';
        step2.classList.remove('active');
        step1.classList.add('active');
    });

    backToStep2.addEventListener('click', () => {
        sellerRegisterFormStep3.style.display = 'none';
        sellerRegisterFormStep2.style.display = 'block';
        step3.classList.remove('active');
        step2.classList.add('active');
    });

    selectPaypal.addEventListener('click', () => {
        paypalForm.style.display = 'block';
        bankForm.style.display = 'none';
        selectPaypal.classList.add('active');
        selectBank.classList.remove('active');
    });

    selectBank.addEventListener('click', () => {
        bankForm.style.display = 'block';
        paypalForm.style.display = 'none';
        selectBank.classList.add('active');
        selectPaypal.classList.remove('active');
    });

    // Add to Cart functionality using event delegation
    servicesGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const button = e.target;
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price'));

            addToCart(id, name, price);
        }
    });

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }
        cartModal.style.display = 'none';
        paymentModal.style.display = 'flex';
        updatePaymentTotal();
    });

    // Complete payment for services
    completePayment.addEventListener('click', () => {
        // Validate payment form
        const cardName = document.getElementById('cardName').value;
        const cardNumber = document.getElementById('cardNumber').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCvc = document.getElementById('cardCvc').value;
        const billingAddress = document.getElementById('billingAddress').value;

        if (!cardName || !cardNumber || !cardExpiry || !cardCvc || !billingAddress) {
            alert('Please fill in all payment details');
            return;
        }

        // Simulate payment processing
        alert('Payment processed successfully! Thank you for your purchase.');

        // In a real app, this would distribute earnings to sellers
        cart.forEach(item => {
            // Simulate adding earnings to sellers
            console.log(`Earnings sent to seller for service: ${item.name}`);
        });

        cart = [];
        updateCart();
        paymentModal.style.display = 'none';
    });

    // Complete payment for plan upgrade
    completePlanPayment.addEventListener('click', () => {
        // Validate payment form
        const cardName = document.getElementById('planCardName').value;
        const cardNumber = document.getElementById('planCardNumber').value;
        const cardExpiry = document.getElementById('planCardExpiry').value;
        const cardCvc = document.getElementById('planCardCvc').value;
        const billingAddress = document.getElementById('planBillingAddress').value;

        if (!cardName || !cardNumber || !cardExpiry || !cardCvc || !billingAddress) {
            alert('Please fill in all payment details');
            return;
        }

        // Determine which plan was selected
        const planAmount = document.getElementById('planPaymentAmount').textContent;
        if (planAmount === '1') {
            sellerPlan = 'basic';
            sellerServicesLimit = 10;
        } else if (planAmount === '5') {
            sellerPlan = 'pro';
            sellerServicesLimit = 999; // Unlimited
        }

        // Simulate payment processing
        alert('Payment processed successfully! Your plan has been upgraded.');

        updateSellerDashboard();
        planPaymentModal.style.display = 'none';
    });

    // Customer login form
    customerLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('customerEmail').value;
        const password = document.getElementById('customerPassword').value;

        // Simple validation for demo
        if (email && password) {
            userType = 'customer';
            userIcon.innerHTML = '<i class="fas fa-user-check"></i>';
            loginModal.style.display = 'none';
            alert('Welcome back! You are now logged in as a customer.');
        } else {
            alert('Please enter valid credentials');
        }
    });

    // Seller login form
    sellerLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('sellerEmail').value;
        const password = document.getElementById('sellerPassword').value;

        // Simple validation for demo
        if (email && password) {
            userType = 'seller';
            userIcon.style.display = 'none';
            sellerIcon.style.display = 'block';
            loginModal.style.display = 'none';
            sellerDashboard.style.display = 'block';
            updateSellerDashboard();
            alert('Welcome back, Seller!');
        } else {
            alert('Please enter valid credentials');
        }
    });

    // Seller registration form
    document.getElementById('sellerRegisterFormStep3').addEventListener('submit', (e) => {
        e.preventDefault();

        // Get payment method details
        let paymentMethod = '';
        let paymentDetails = '';

        if (paypalForm.style.display !== 'none') {
            const paypalEmail = document.getElementById('paypalEmail').value;
            if (!paypalEmail) {
                alert('Please enter your PayPal email');
                return;
            }
            paymentMethod = 'PayPal';
            paymentDetails = paypalEmail;
        } else if (bankForm.style.display !== 'none') {
            const bankName = document.getElementById('bankName').value;
            const accountNumber = document.getElementById('accountNumber').value;
            const routingNumber = document.getElementById('routingNumber').value;

            if (!bankName || !accountNumber || !routingNumber) {
                alert('Please fill in all bank details');
                return;
            }
            paymentMethod = 'Bank Account';
            paymentDetails = `${bankName} - ${accountNumber}`;
        } else {
            alert('Please select a payment method');
            return;
        }

        // Complete registration
        userType = 'seller';
        paymentAccountLinked = true;
        userIcon.style.display = 'none';
        sellerIcon.style.display = 'block';
        sellerRegisterModal.style.display = 'none';
        sellerDashboard.style.display = 'block';

        // Send verification data to email (simulated)
        const sellerData = {
            name: document.getElementById('sellerRegisterName').value,
            email: document.getElementById('sellerRegisterEmail').value,
            skills: document.getElementById('sellerSkills').value,
            idType: document.getElementById('idType').value,
            idNumber: document.getElementById('idNumber').value,
            paymentMethod: paymentMethod,
            paymentDetails: paymentDetails,
            timestamp: new Date().toISOString()
        };

    // In a real app, this would send data to a server, not log it to the console
    // console.log('Seller verification data sent to techaxiom0@gmail.com:', sellerData);

        alert('Registration completed successfully! Your account is now active. Verification data has been sent to admin.');
        updateSellerDashboard();
    });

    // Create service form
    createServiceForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Check service limit for free plan
        if (sellerPlan === 'free' && sellerServices.length >= sellerServicesLimit) {
            alert('You have reached your service limit with the Free plan. Please upgrade to create more services.');
            planLimitWarning.style.display = 'block';
            return;
        }

        const title = document.getElementById('serviceTitle').value;
        const category = document.getElementById('serviceCategory').value;
        const description = document.getElementById('serviceDescription').value;
        const price = document.getElementById('servicePrice').value;
        const delivery = document.getElementById('serviceDelivery').value;
        const revisions = document.getElementById('serviceRevisions').value;

        // Add service to seller's list
        const service = {
            id: Date.now(),
            title: title,
            category: category,
            description: description,
            price: price,
            delivery: delivery,
            revisions: revisions,
            createdAt: new Date().toISOString()
        };

        sellerServices.push(service);

        // Reset form
        createServiceForm.reset();
        createServiceModal.style.display = 'none';

        // Update dashboard
        updateSellerDashboard();

        alert('Service created successfully!');
    });

    // Register form
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirm = document.getElementById('registerConfirm').value;

        if (password !== confirm) {
            alert('Passwords do not match');
            return;
        }

        userType = 'customer';
        userIcon.innerHTML = '<i class="fas fa-user-check"></i>';
        registerModal.style.display = 'none';
        alert(`Welcome ${name}! Your account has been created successfully.`);
    });

    // Functions
    function resetSellerRegistration() {
        sellerRegisterFormStep1.style.display = 'block';
        sellerRegisterFormStep2.style.display = 'none';
        sellerRegisterFormStep3.style.display = 'none';
        step1.classList.add('active');
        step2.classList.remove('active');
        step3.classList.remove('active');
        paypalForm.style.display = 'none';
        bankForm.style.display = 'none';
        selectPaypal.classList.remove('active');
        selectBank.classList.remove('active');
    }

    function checkServiceLimit() {
        if (sellerPlan === 'free' && sellerServices.length >= sellerServicesLimit) {
            planLimitWarning.style.display = 'block';
            createServiceForm.style.display = 'none';
        } else {
            planLimitWarning.style.display = 'none';
            createServiceForm.style.display = 'block';
        }
    }

    function updateSellerDashboard() {
        // Update plan info
        currentPlan.textContent = sellerPlan.charAt(0).toUpperCase() + sellerPlan.slice(1);
        servicesCount.textContent = sellerServices.length;
        servicesLimit.textContent = sellerServicesLimit;

        // Update payment account status
        paymentAccountStatus.textContent = paymentAccountLinked ?
            'Payment account linked' : 'No payment account linked';
        paymentAccountStatus.style.color = paymentAccountLinked ? 'green' : 'red';

        // Update services list
        sellerServiceList.innerHTML = '';
        sellerServices.forEach(service => {
            const serviceItem = document.createElement('div');
            serviceItem.className = 'service-item';
            serviceItem.innerHTML = `
                <h4>${service.title}</h4>
                <p>${service.description}</p>
                <p><strong>Price: $${service.price}</strong> | Delivery: ${service.delivery} days</p>
                <div class="service-actions">
                    <button class="btn btn-seller">Edit</button>
                    <button class="btn btn-outline">View Orders</button>
                </div>
            `;
            sellerServiceList.appendChild(serviceItem);
        });

        // Update earnings
        document.getElementById('totalEarnings').textContent = sellerEarnings;
        document.getElementById('availableEarnings').textContent = sellerEarnings;
    }

    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id,
                name,
                price,
                quantity: 1
            });
        }

        updateCart();
        cartModal.style.display = 'block';
    }

    function updateCart() {
        // Update cart count
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;

        // Update cart items display
        cartItems.innerHTML = '';

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            checkoutBtn.disabled = true;
        } else {
            emptyCartMessage.style.display = 'none';
            checkoutBtn.disabled = false;

            let total = 0;

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="cart-item-img">
                        <i class="fas fa-tools"></i>
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                        <div class="cart-item-actions">
                            <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn increase" data-id="${item.id}">+</button>
                            <button class="btn btn-outline remove" data-id="${item.id}" style="margin-left: 10px;">Remove</button>
                        </div>
                    </div>
                `;

                cartItems.appendChild(cartItemElement);
            });

            // Add event listeners to quantity buttons
            document.querySelectorAll('.decrease').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = e.target.getAttribute('data-id');
                    decreaseQuantity(id);
                });
            });

            document.querySelectorAll('.increase').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = e.target.getAttribute('data-id');
                    increaseQuantity(id);
                });
            });

            document.querySelectorAll('.remove').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = e.target.getAttribute('data-id');
                    removeFromCart(id);
                });
            });

            cartTotal.textContent = `$${total.toFixed(2)}`;
        }
    }

    function updatePaymentTotal() {
        const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        paymentTotal.textContent = total.toFixed(2);
    }

    function increaseQuantity(id) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += 1;
            updateCart();
        }
    }

    function decreaseQuantity(id) {
        const item = cart.find(item => item.id === id);
        if (item) {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                removeFromCart(id);
                return;
            }
            updateCart();
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
        if (e.target === sellerRegisterModal) {
            sellerRegisterModal.style.display = 'none';
        }
        if (e.target === createServiceModal) {
            createServiceModal.style.display = 'none';
        }
        if (e.target === planPaymentModal) {
            planPaymentModal.style.display = 'none';
        }
        if (e.target === paymentModal) {
            paymentModal.style.display = 'none';
        }
    });

    // Initial render
    renderServices();
})();