<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rise Store - Digital Marketplace</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary-color: #FF6B6B;
            --secondary-color: #4ECDC4;
            --accent-color: #FFD166;
            --dark-color: #1A535C;
            --light-color: #F7FFF7;
            --gradient: linear-gradient(135deg, #FF6B6B, #4ECDC4);
            --admin-color: #9B59B6;
            --payment-color: #27ae60;
            --seller-color: #3498db;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f5f7fa;
            color: #333;
            line-height: 1.6;
        }
        
        .container {
            width: 90%;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 15px;
        }
        
        /* Header */
        header {
            background: var(--gradient);
            color: white;
            padding: 1rem 0;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            display: flex;
            align-items: center;
            font-size: 1.8rem;
            font-weight: 800;
            color: white;
            text-decoration: none;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .logo-icon {
            margin-right: 10px;
            font-size: 2rem;
            transform: rotate(-5deg);
        }
        
        .logo span {
            color: var(--accent-color);
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        }
        
        nav ul {
            display: flex;
            list-style: none;
        }
        
        nav ul li {
            margin-left: 1.5rem;
        }
        
        nav ul li a {
            color: white;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s;
            padding: 5px 10px;
            border-radius: 4px;
        }
        
        nav ul li a:hover {
            background-color: rgba(255, 255, 255, 0.2);
            transform: translateY(-2px);
        }
        
        .header-actions {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .cart-icon, .user-icon, .admin-icon, .seller-icon {
            position: relative;
            cursor: pointer;
            transition: transform 0.3s;
        }
        
        .cart-icon:hover, .user-icon:hover, .admin-icon:hover, .seller-icon:hover {
            transform: scale(1.1);
        }
        
        .admin-icon {
            color: var(--admin-color);
        }
        
        .seller-icon {
            color: var(--seller-color);
        }
        
        .cart-count {
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: var(--accent-color);
            color: var(--dark-color);
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 0.8rem;
            font-weight: bold;
        }
        
        .user-badge {
            display: flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 255, 255, 0.2);
            padding: 5px 12px;
            border-radius: 20px;
        }
        
        .btn {
            display: inline-block;
            padding: 0.7rem 1.5rem;
            background-color: var(--accent-color);
            color: var(--dark-color);
            border: none;
            border-radius: 30px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s;
            text-decoration: none;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        
        .btn:hover {
            background-color: #ffc145;
            transform: translateY(-3px);
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
        }
        
        .btn-outline {
            background-color: transparent;
            border: 2px solid var(--accent-color);
            color: var(--accent-color);
        }
        
        .btn-outline:hover {
            background-color: var(--accent-color);
            color: var(--dark-color);
        }
        
        .btn-admin {
            background-color: var(--admin-color);
            color: white;
        }
        
        .btn-admin:hover {
            background-color: #8e44ad;
        }
        
        .btn-seller {
            background-color: var(--seller-color);
            color: white;
        }
        
        .btn-seller:hover {
            background-color: #2980b9;
        }
        
        .btn-payment {
            background-color: var(--payment-color);
            color: white;
            width: 100%;
            padding: 1rem;
            font-size: 1.1rem;
            margin-top: 1rem;
        }
        
        .btn-payment:hover {
            background-color: #219653;
        }
        
        /* Hero Section */
        .hero {
            background: linear-gradient(rgba(26, 83, 92, 0.8), rgba(26, 83, 92, 0.9)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80');
            background-size: cover;
            background-position: center;
            color: white;
            padding: 5rem 0;
            text-align: center;
        }
        
        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .hero p {
            font-size: 1.2rem;
            max-width: 700px;
            margin: 0 auto 2rem;
        }
        
        .hero-btns {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-top: 2rem;
        }
        
        /* Sections */
        .section {
            padding: 5rem 0;
        }
        
        .section-title {
            text-align: center;
            margin-bottom: 3rem;
            color: var(--dark-color);
        }
        
        .section-title h2 {
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
            position: relative;
            display: inline-block;
        }
        
        .section-title h2:after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 4px;
            background: var(--gradient);
            border-radius: 2px;
        }
        
        .section-title p {
            color: #777;
            max-width: 600px;
            margin: 1.5rem auto 0;
        }
        
        /* Categories Section */
        .categories {
            background-color: var(--light-color);
        }
        
        .categories-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1.5rem;
        }
        
        .category-card {
            background: white;
            padding: 2rem 1.5rem;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
            cursor: pointer;
        }
        
        .category-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
        }
        
        .category-icon {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        
        .category-card h3 {
            color: var(--dark-color);
            font-size: 1.2rem;
        }
        
        /* Services Grid */
        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 2rem;
        }
        
        .service-card {
            background-color: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
            transition: all 0.3s;
            position: relative;
        }
        
        .service-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
        }
        
        .service-card:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: var(--gradient);
        }
        
        .service-img {
            height: 180px;
            background: var(--gradient);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
        
        .service-info {
            padding: 1.5rem;
        }
        
        .seller-info {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 1rem;
        }
        
        .seller-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: var(--seller-color);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
        }
        
        .seller-details h4 {
            font-size: 1rem;
            margin-bottom: 2px;
        }
        
        .seller-details .rating {
            color: var(--accent-color);
            font-size: 0.9rem;
        }
        
        .service-info h3 {
            margin-bottom: 0.5rem;
            font-size: 1.3rem;
            color: var(--dark-color);
        }
        
        .service-info p {
            color: #777;
            margin-bottom: 1rem;
            font-size: 0.95rem;
        }
        
        .service-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            font-size: 0.9rem;
            color: #777;
        }
        
        .service-price {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .price {
            font-weight: bold;
            color: var(--primary-color);
            font-size: 1.3rem;
        }
        
        /* Pricing Plans */
        .pricing {
            background-color: var(--light-color);
        }
        
        .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 2rem;
        }
        
        .pricing-card {
            background: white;
            border-radius: 12px;
            padding: 2.5rem 2rem;
            text-align: center;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
            position: relative;
            overflow: hidden;
        }
        
        .pricing-card.popular {
            border: 2px solid var(--accent-color);
            transform: scale(1.05);
        }
        
        .pricing-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.12);
        }
        
        .pricing-card.popular:hover {
            transform: scale(1.05) translateY(-8px);
        }
        
        .popular-badge {
            position: absolute;
            top: 0;
            right: 0;
            background: var(--accent-color);
            color: var(--dark-color);
            padding: 0.5rem 1.5rem;
            font-weight: bold;
            font-size: 0.9rem;
            border-radius: 0 0 0 12px;
        }
        
        .plan-icon {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            background: var(--gradient);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        
        .pricing-card h3 {
            margin-bottom: 1rem;
            color: var(--dark-color);
            font-size: 1.5rem;
        }
        
        .price-amount {
            font-size: 2.5rem;
            font-weight: bold;
            color: var(--primary-color);
            margin-bottom: 1.5rem;
        }
        
        .price-amount span {
            font-size: 1rem;
            color: #777;
        }
        
        .plan-features {
            list-style: none;
            margin-bottom: 2rem;
            text-align: left;
        }
        
        .plan-features li {
            margin-bottom: 0.8rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .plan-features li i {
            color: var(--secondary-color);
        }
        
        /* User Services Section */
        .user-services {
            background: var(--gradient);
            color: white;
        }
        
        .user-services .section-title h2 {
            color: white;
        }
        
        .user-services .section-title h2:after {
            background: white;
        }
        
        .user-services .section-title p {
            color: rgba(255, 255, 255, 0.9);
        }
        
        /* Payment Methods */
        .payment-methods {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 2rem;
            flex-wrap: wrap;
        }
        
        .payment-method {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            padding: 15px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s;
        }
        
        .payment-method:hover {
            transform: translateY(-5px);
        }
        
        .payment-icon {
            font-size: 2.5rem;
            color: var(--dark-color);
        }
        
        /* Employment Section */
        .employment {
            text-align: center;
        }
        
        .employment p {
            max-width: 700px;
            margin: 0 auto 2rem;
            color: #777;
        }
        
        /* Footer */
        footer {
            background-color: var(--dark-color);
            color: white;
            padding: 4rem 0 1.5rem;
        }
        
        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 2.5rem;
            margin-bottom: 2rem;
        }
        
        .footer-column h3 {
            margin-bottom: 1.5rem;
            font-size: 1.3rem;
            color: var(--secondary-color);
        }
        
        .footer-column p, .footer-column li {
            color: #ddd;
        }
        
        .footer-column ul {
            list-style: none;
        }
        
        .footer-column ul li {
            margin-bottom: 0.8rem;
        }
        
        .footer-column ul li a {
            color: #ddd;
            text-decoration: none;
            transition: color 0.3s;
        }
        
        .footer-column ul li a:hover {
            color: var(--secondary-color);
        }
        
        .social-links {
            display: flex;
            gap: 15px;
            margin-top: 1rem;
        }
        
        .social-links a {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            color: white;
            text-decoration: none;
            transition: all 0.3s;
        }
        
        .social-links a:hover {
            background: var(--secondary-color);
            transform: translateY(-3px);
        }
        
        .footer-bottom {
            text-align: center;
            padding-top: 1.5rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: #aaa;
            font-size: 0.9rem;
        }
        
        /* Modal */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            justify-content: center;
            align-items: center;
        }
        
        .modal-content {
            background-color: white;
            padding: 2.5rem;
            border-radius: 12px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            position: relative;
        }
        
        .modal-content:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: var(--gradient);
            border-radius: 12px 12px 0 0;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        
        .modal-header h2 {
            color: var(--dark-color);
        }
        
        .close-modal {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #777;
            transition: color 0.3s;
        }
        
        .close-modal:hover {
            color: var(--primary-color);
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: var(--dark-color);
        }
        
        .form-group input, .form-group textarea, .form-group select {
            width: 100%;
            padding: 0.8rem 1rem;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 1rem;
            transition: border 0.3s;
        }
        
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
            border-color: var(--secondary-color);
            outline: none;
        }
        
        .form-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1.5rem;
        }
        
        .form-footer a {
            color: var(--primary-color);
            text-decoration: none;
            font-weight: 500;
        }
        
        /* Payment Form */
        .payment-form {
            max-width: 600px;
            margin: 0 auto;
        }
        
        .card-element {
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: white;
            margin-bottom: 1.5rem;
        }
        
        .card-row {
            display: flex;
            gap: 15px;
        }
        
        .card-row .form-group {
            flex: 1;
        }
        
        .payment-security {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 1rem;
            color: #777;
            font-size: 0.9rem;
        }
        
        /* Shopping Cart */
        .cart-modal {
            display: none;
            position: fixed;
            top: 0;
            right: 0;
            width: 100%;
            max-width: 450px;
            height: 100%;
            background-color: white;
            box-shadow: -5px 0 25px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            overflow-y: auto;
        }
        
        .cart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid #eee;
            background: var(--gradient);
            color: white;
        }
        
        .cart-items {
            padding: 1.5rem;
        }
        
        .cart-item {
            display: flex;
            margin-bottom: 1.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid #eee;
        }
        
        .cart-item-img {
            width: 80px;
            height: 80px;
            background: var(--gradient);
            border-radius: 8px;
            margin-right: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
        
        .cart-item-info {
            flex: 1;
        }
        
        .cart-item-info h4 {
            margin-bottom: 0.5rem;
            color: var(--dark-color);
        }
        
        .cart-item-info p {
            color: #777;
            margin-bottom: 0.5rem;
        }
        
        .cart-item-actions {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .quantity-btn {
            width: 30px;
            height: 30px;
            border: 1px solid #ddd;
            background: none;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .quantity-btn:hover {
            background-color: #f0f0f0;
        }
        
        .cart-footer {
            padding: 1.5rem;
            border-top: 1px solid #eee;
            background-color: #f9f9f9;
        }
        
        .cart-total {
            display: flex;
            justify-content: space-between;
            margin-bottom: 1.5rem;
            font-weight: bold;
            font-size: 1.3rem;
            color: var(--dark-color);
        }
        
        /* Admin Dashboard */
        .admin-dashboard, .seller-dashboard {
            display: none;
            position: fixed;
            top: 0;
            right: 0;
            width: 100%;
            max-width: 800px;
            height: 100%;
            background-color: white;
            box-shadow: -5px 0 25px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            overflow-y: auto;
        }
        
        .dashboard-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid #eee;
            color: white;
        }
        
        .admin-dashboard .dashboard-header {
            background: var(--admin-color);
        }
        
        .seller-dashboard .dashboard-header {
            background: var(--seller-color);
        }
        
        .dashboard-content {
            padding: 1.5rem;
        }
        
        .dashboard-section {
            margin-bottom: 2.5rem;
        }
        
        .dashboard-section h3 {
            margin-bottom: 1rem;
            color: var(--dark-color);
            border-bottom: 2px solid var(--admin-color);
            padding-bottom: 0.5rem;
        }
        
        .seller-dashboard .dashboard-section h3 {
            border-bottom-color: var(--seller-color);
        }
        
        .service-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 1.5rem;
        }
        
        .service-item {
            background: white;
            padding: 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            border-left: 4px solid var(--admin-color);
        }
        
        .seller-dashboard .service-item {
            border-left-color: var(--seller-color);
        }
        
        .service-item h4 {
            margin-bottom: 0.5rem;
            color: var(--dark-color);
        }
        
        .service-item p {
            color: #777;
            margin-bottom: 1rem;
            font-size: 0.9rem;
        }
        
        .service-actions {
            display: flex;
            gap: 10px;
        }
        
        /* Success Message */
        .success-message {
            background-color: #d4edda;
            color: #155724;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            border: 1px solid #c3e6cb;
        }
        
        /* Login Options */
        .login-options {
            display: flex;
            gap: 10px;
            margin-bottom: 1.5rem;
        }
        
        .login-option-btn {
            flex: 1;
            padding: 0.8rem;
            border: 2px solid #ddd;
            background: white;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s;
        }
        
        .login-option-btn.active {
            border-color: var(--primary-color);
            background-color: var(--primary-color);
            color: white;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .header-content {
                flex-direction: column;
                gap: 1rem;
            }
            
            nav ul {
                flex-wrap: wrap;
                justify-content: center;
            }
            
            nav ul li {
                margin: 0.5rem;
            }
            
            .hero h1 {
                font-size: 2.5rem;
            }
            
            .hero-btns {
                flex-direction: column;
                align-items: center;
            }
            
            .section {
                padding: 3rem 0;
            }
            
            .section-title h2 {
                font-size: 2rem;
            }
            
            .card-row {
                flex-direction: column;
                gap: 0;
            }
            
            .login-options {
                flex-direction: column;
            }
            
            .pricing-grid {
                grid-template-columns: 1fr;
            }
            
            .pricing-card.popular {
                transform: scale(1);
            }
            
            .pricing-card.popular:hover {
                transform: translateY(-8px);
            }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="container">
            <div class="header-content">
                <a href="#" class="logo">
                    <i class="fas fa-rocket logo-icon"></i>
                    Rise <span>Store</span>
                </a>
                <nav>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#categories">Categories</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#user-services">Sell Services</a></li>
                    </ul>
                </nav>
                <div class="header-actions">
                    <div class="user-icon" id="userIcon">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="admin-icon" id="adminIcon" style="display: none;">
                        <i class="fas fa-crown"></i>
                    </div>
                    <div class="seller-icon" id="sellerIcon" style="display: none;">
                        <i class="fas fa-store"></i>
                    </div>
                    <div class="cart-icon" id="cartIcon">
                        <i class="fas fa-shopping-cart"></i>
                        <span class="cart-count">0</span>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="container">
            <h1>Find The Perfect Digital Services</h1>
            <p>Connect with skilled freelancers to complete your projects. From web development to graphic design, find the right service for your needs.</p>
            <div class="hero-btns">
                <a href="#services" class="btn">Explore Services</a>
                <a href="#user-services" class="btn btn-outline">Become a Seller</a>
            </div>
        </div>
    </section>

    <!-- Categories Section -->
    <section class="section categories" id="categories">
        <div class="container">
            <div class="section-title">
                <h2>Popular Categories</h2>
                <p>Browse services by category to find exactly what you need</p>
            </div>
            <div class="categories-grid">
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-code"></i>
                    </div>
                    <h3>Web Development</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-paint-brush"></i>
                    </div>
                    <h3>Graphic Design</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-pen-nib"></i>
                    </div>
                    <h3>Content Writing</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h3>Digital Marketing</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-video"></i>
                    </div>
                    <h3>Video Editing</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h3>App Development</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-bullhorn"></i>
                    </div>
                    <h3>Social Media</h3>
                </div>
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-search"></i>
                    </div>
                    <h3>SEO</h3>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section class="section" id="services">
        <div class="container">
            <div class="section-title">
                <h2>Popular Services</h2>
                <p>Discover the most in-demand services from our talented sellers</p>
            </div>
            <div class="services-grid">
                <!-- Service 1 -->
                <div class="service-card">
                    <div class="service-img">
                        <i class="fas fa-laptop-code fa-3x"></i>
                    </div>
                    <div class="service-info">
                        <div class="seller-info">
                            <div class="seller-avatar">JD</div>
                            <div class="seller-details">
                                <h4>John Designer</h4>
                                <div class="rating">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star-half-alt"></i>
                                    <span>4.5 (128)</span>
                                </div>
                            </div>
                        </div>
                        <h3>Professional Website Design</h3>
                        <p>I will design a modern, responsive website that converts visitors into customers.</p>
                        <div class="service-meta">
                            <span><i class="fas fa-clock"></i> 3 Days Delivery</span>
                            <span><i class="fas fa-sync-alt"></i> Unlimited Revisions</span>
                        </div>
                        <div class="service-price">
                            <span class="price">$45</span>
                            <button class="btn btn-outline add-to-cart" data-id="1" data-name="Professional Website Design" data-price="45">Add to Cart</button>
                        </div>
                    </div>
                </div>
                
                <!-- Service 2 -->
                <div class="service-card">
                    <div class="service-img">
                        <i class="fas fa-pen-nib fa-3x"></i>
                    </div>
                    <div class="service-info">
                        <div class="seller-info">
                            <div class="seller-avatar">CW</div>
                            <div class="seller-details">
                                <h4>Content Writer</h4>
                                <div class="rating">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="far fa-star"></i>
                                    <span>4.0 (96)</span>
                                </div>
                            </div>
                        </div>
                        <h3>SEO Blog Articles</h3>
                        <p>I will write engaging, SEO-optimized blog articles that rank on Google.</p>
                        <div class="service-meta">
                            <span><i class="fas fa-clock"></i> 2 Days Delivery</span>
                            <span><i class="fas fa-sync-alt"></i> 2 Revisions</span>
                        </div>
                        <div class="service-price">
                            <span class="price">$25</span>
                            <button class="btn btn-outline add-to-cart" data-id="2" data-name="SEO Blog Articles" data-price="25">Add to Cart</button>
                        </div>
                    </div>
                </div>
                
                <!-- Service 3 -->
                <div class="service-card">
                    <div class="service-img">
                        <i class="fas fa-video fa-3x"></i>
                    </div>
                    <div class="service-info">
                        <div class="seller-info">
                            <div class="seller-avatar">VE</div>
                            <div class="seller-details">
                                <h4>Video Editor Pro</h4>
                                <div class="rating">
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <i class="fas fa-star"></i>
                                    <span>5.0 (204)</span>
                                </div>
                            </div>
                        </div>
                        <h3>YouTube Video Editing</h3>
                        <p>I will edit your YouTube videos with transitions, effects, and professional color grading.</p>
                        <div class="service-meta">
                            <span><i class="fas fa-clock"></i> 5 Days Delivery</span>
                            <span><i class="fas fa-sync-alt"></i> 3 Revisions</span>
                        </div>
                        <div class="service-price">
                            <span class="price">$60</span>
                            <button class="btn btn-outline add-to-cart" data-id="3" data-name="YouTube Video Editing" data-price="60">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Pricing Plans -->
    <section class="section pricing" id="pricing">
        <div class="container">
            <div class="section-title">
                <h2>Choose Your Plan</h2>
                <p>Select the perfect plan to boost your visibility and sales</p>
            </div>
            <div class="pricing-grid">
                <!-- Free Plan -->
                <div class="pricing-card">
                    <div class="plan-icon">
                        <i class="fas fa-user"></i>
                    </div>
                    <h3>Free</h3>
                    <div class="price-amount">$0 <span>/month</span></div>
                    <ul class="plan-features">
                        <li><i class="fas fa-check"></i> Create up to 3 service listings</li>
                        <li><i class="fas fa-check"></i> Basic seller profile</li>
                        <li><i class="fas fa-check"></i> Standard visibility in search</li>
                        <li><i class="fas fa-times"></i> <del>Priority customer support</del></li>
                        <li><i class="fas fa-times"></i> <del>Advanced analytics</del></li>
                    </ul>
                    <button class="btn btn-outline">Get Started</button>
                </div>
                
                <!-- Basic Plan -->
                <div class="pricing-card popular">
                    <div class="popular-badge">Most Popular</div>
                    <div class="plan-icon">
                        <i class="fas fa-star"></i>
                    </div>
                    <h3>Basic</h3>
                    <div class="price-amount">$1 <span>/month</span></div>
                    <ul class="plan-features">
                        <li><i class="fas fa-check"></i> Create up to 10 service listings</li>
                        <li><i class="fas fa-check"></i> Enhanced seller profile</li>
                        <li><i class="fas fa-check"></i> Higher visibility in search</li>
                        <li><i class="fas fa-check"></i> Priority customer support</li>
                        <li><i class="fas fa-times"></i> <del>Advanced analytics</del></li>
                    </ul>
                    <button class="btn">Choose Plan</button>
                </div>
                
                <!-- Pro Plan -->
                <div class="pricing-card">
                    <div class="plan-icon">
                        <i class="fas fa-gem"></i>
                    </div>
                    <h3>Professional</h3>
                    <div class="price-amount">$5 <span>/month</span></div>
                    <ul class="plan-features">
                        <li><i class="fas fa-check"></i> Unlimited service listings</li>
                        <li><i class="fas fa-check"></i> Premium seller profile</li>
                        <li><i class="fas fa-check"></i> Highest visibility in search</li>
                        <li><i class="fas fa-check"></i> 24/7 priority support</li>
                        <li><i class="fas fa-check"></i> Advanced analytics dashboard</li>
                    </ul>
                    <button class="btn">Choose Plan</button>
                </div>
            </div>
        </div>
    </section>

    <!-- User Services Section -->
    <section class="section user-services" id="user-services">
        <div class="container">
            <div class="section-title">
                <h2>Become a Seller</h2>
                <p>Start selling your services and grow your business</p>
            </div>
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-img">
                        <i class="fas fa-plus-circle fa-3x"></i>
                    </div>
                    <div class="service-info">
                        <h3>Create Your Service</h3>
                        <p>Set up your service with details, pricing, and delivery time. Showcase your skills to potential clients.</p>
                        <button class="btn btn-seller" id="createServiceBtn">Create Service</button>
                    </div>
                </div>
                
                <div class="service-card">
                    <div class="service-img">
                        <i class="fas fa-chart-line fa-3x"></i>
                    </div>
                    <div class="service-info">
                        <h3>Grow Your Business</h3>
                        <p>Use our tools to track performance, get insights, and optimize your services for better results.</p>
                        <button class="btn btn-seller">View Analytics</button>
                    </div>
                </div>
                
                <div class="service-card">
                    <div class="service-img">
                        <i class="fas fa-users fa-3x"></i>
                    </div>
                    <div class="service-info">
                        <h3>Connect With Clients</h3>
                        <p>Build relationships with clients, get reviews, and establish your reputation in the marketplace.</p>
                        <button class="btn btn-seller">My Clients</button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>Rise Store</h3>
                    <p>Your premier marketplace for digital services. Connect with talented freelancers and grow your business.</p>
                    <div class="social-links">
                        <a href="https://www.linkedin.com/in/fares-boujeddien-b28115384?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" title="LinkedIn">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                        <a href="https://x.com/FBoujeddaien?t=lBh01D3NbHO-1kCCrkPidg&s=09" title="Twitter">
                            <i class="fab fa-twitter"></i>
                        </a>
                    </div>
                </div>
                <div class="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#categories">Categories</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#user-services">Become a Seller</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h3>Contact</h3>
                    <ul>
                        <li>Services: risetech744@gmail.com</li>
                        <li>Employment: techaxiom0@gmail.com</li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h3>Payment Methods</h3>
                    <ul>
                        <li>Credit/Debit Cards</li>
                        <li>PayPal</li>
                        <li>Bank Transfer</li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2023 Rise Store. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- Login Modal -->
    <div class="modal" id="loginModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Login to Rise Store</h2>
                <button class="close-modal">&times;</button>
            </div>
            
            <div class="login-options">
                <button class="login-option-btn active" id="customerLoginBtn">Customer Login</button>
                <button class="login-option-btn" id="sellerLoginBtn">Seller Login</button>
                <button class="login-option-btn" id="developerLoginBtn">Developer Login</button>
            </div>
            
            <!-- Customer Login Form -->
            <form id="customerLoginForm">
                <div class="form-group">
                    <label for="customerEmail">Email</label>
                    <input type="email" id="customerEmail" required>
                </div>
                <div class="form-group">
                    <label for="customerPassword">Password</label>
                    <input type="password" id="customerPassword" required>
                </div>
                <button type="submit" class="btn" style="width: 100%;">Login as Customer</button>
                <div class="form-footer">
                    <a href="#">Forgot Password?</a>
                    <a href="#" id="showRegister">Create Account</a>
                </div>
            </form>
            
            <!-- Seller Login Form -->
            <form id="sellerLoginForm" style="display: none;">
                <div class="form-group">
                    <label for="sellerEmail">Email</label>
                    <input type="email" id="sellerEmail" required>
                </div>
                <div class="form-group">
                    <label for="sellerPassword">Password</label>
                    <input type="password" id="sellerPassword" required>
                </div>
                <button type="submit" class="btn btn-seller" style="width: 100%;">Login as Seller</button>
                <div class="form-footer">
                    <a href="#">Forgot Password?</a>
                    <a href="#" id="showSellerRegister">Become a Seller</a>
                </div>
            </form>
            
            <!-- Developer Login Form -->
            <form id="developerLoginForm" style="display: none;">
                <div class="success-message" id="devSuccessMessage" style="display: none;">
                    Verification email sent to techaxiom0@gmail.com. Please check your inbox.
                </div>
                <div class="form-group">
                    <label for="devEmail">Developer Email</label>
                    <input type="email" id="devEmail" value="techaxiom0@gmail.com" readonly>
                </div>
                <div class="form-group">
                    <label for="devPassword">Password</label>
                    <input type="password" id="devPassword" required>
                </div>
                <div class="form-group">
                    <label for="devCode">Verification Code</label>
                    <input type="text" id="devCode" placeholder="Enter code sent to your email">
                </div>
                <button type="submit" class="btn btn-admin" style="width: 100%;">Verify & Login</button>
                <div class="form-footer">
                    <a href="#" id="sendVerification">Send Verification Code</a>
                </div>
            </form>
        </div>
    </div>

    <!-- Register Modal -->
    <div class="modal" id="registerModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Create Customer Account</h2>
                <button class="close-modal">&times;</button>
            </div>
            <form id="registerForm">
                <div class="form-group">
                    <label for="registerName">Full Name</label>
                    <input type="text" id="registerName" required>
                </div>
                <div class="form-group">
                    <label for="registerEmail">Email</label>
                    <input type="email" id="registerEmail" required>
                </div>
                <div class="form-group">
                    <label for="registerPassword">Password</label>
                    <input type="password" id="registerPassword" required>
                </div>
                <div class="form-group">
                    <label for="registerConfirm">Confirm Password</label>
                    <input type="password" id="registerConfirm" required>
                </div>
                <button type="submit" class="btn" style="width: 100%;">Create Account</button>
                <div class="form-footer">
                    <a href="#" id="showLogin">Already have an account?</a>
                </div>
            </form>
        </div>
    </div>

    <!-- Seller Register Modal -->
    <div class="modal" id="sellerRegisterModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Become a Seller</h2>
                <button class="close-modal">&times;</button>
            </div>
            <form id="sellerRegisterForm">
                <div class="form-group">
                    <label for="sellerRegisterName">Full Name</label>
                    <input type="text" id="sellerRegisterName" required>
                </div>
                <div class="form-group">
                    <label for="sellerRegisterEmail">Email</label>
                    <input type="email" id="sellerRegisterEmail" required>
                </div>
                <div class="form-group">
                    <label for="sellerRegisterPassword">Password</label>
                    <input type="password" id="sellerRegisterPassword" required>
                </div>
                <div class="form-group">
                    <label for="sellerRegisterConfirm">Confirm Password</label>
                    <input type="password" id="sellerRegisterConfirm" required>
                </div>
                <div class="form-group">
                    <label for="sellerSkills">Your Skills</label>
                    <input type="text" id="sellerSkills" placeholder="e.g. Web Design, Content Writing" required>
                </div>
                <button type="submit" class="btn btn-seller" style="width: 100%;">Become a Seller</button>
                <div class="form-footer">
                    <a href="#" id="showSellerLogin">Already a seller?</a>
                </div>
            </form>
        </div>
    </div>

    <!-- Create Service Modal -->
    <div class="modal" id="createServiceModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Create New Service</h2>
                <button class="close-modal">&times;</button>
            </div>
            <form id="createServiceForm">
                <div class="form-group">
                    <label for="serviceTitle">Service Title</label>
                    <input type="text" id="serviceTitle" placeholder="e.g. Professional Logo Design" required>
                </div>
                <div class="form-group">
                    <label for="serviceCategory">Category</label>
                    <select id="serviceCategory" required>
                        <option value="">Select Category</option>
                        <option value="web-development">Web Development</option>
                        <option value="graphic-design">Graphic Design</option>
                        <option value="content-writing">Content Writing</option>
                        <option value="digital-marketing">Digital Marketing</option>
                        <option value="video-editing">Video Editing</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="serviceDescription">Service Description</label>
                    <textarea id="serviceDescription" rows="4" placeholder="Describe what you will deliver..." required></textarea>
                </div>
                <div class="form-group">
                    <label for="servicePrice">Price ($)</label>
                    <input type="number" id="servicePrice" min="5" max="1000" required>
                </div>
                <div class="form-group">
                    <label for="serviceDelivery">Delivery Time (Days)</label>
                    <input type="number" id="serviceDelivery" min="1" max="30" required>
                </div>
                <div class="form-group">
                    <label for="serviceRevisions">Number of Revisions</label>
                    <input type="number" id="serviceRevisions" min="0" max="10" required>
                </div>
                <button type="submit" class="btn btn-seller" style="width: 100%;">Create Service</button>
            </form>
        </div>
    </div>

    <!-- Payment Modal -->
    <div class="modal" id="paymentModal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Complete Your Purchase</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="payment-form">
                <div class="form-group">
                    <label for="cardName">Name on Card</label>
                    <input type="text" id="cardName" placeholder="John Doe" required>
                </div>
                <div class="form-group">
                    <label for="cardNumber">Card Number</label>
                    <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" required>
                </div>
                <div class="card-row">
                    <div class="form-group">
                        <label for="cardExpiry">Expiry Date</label>
                        <input type="text" id="cardExpiry" placeholder="MM/YY" required>
                    </div>
                    <div class="form-group">
                        <label for="cardCvc">CVC</label>
                        <input type="text" id="cardCvc" placeholder="123" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="billingAddress">Billing Address</label>
                    <input type="text" id="billingAddress" placeholder="123 Main St, City, Country" required>
                </div>
                
                <div class="payment-security">
                    <i class="fas fa-lock"></i>
                    <span>Your payment information is secure and encrypted</span>
                </div>
                
                <button type="button" class="btn btn-payment" id="completePayment">
                    <i class="fas fa-lock"></i> Pay Now - $<span id="paymentTotal">0.00</span>
                </button>
                
                <div class="payment-methods" style="margin-top: 1.5rem; justify-content: center;">
                    <div class="payment-method" style="padding: 10px;">
                        <i class="fab fa-cc-visa payment-icon"></i>
                    </div>
                    <div class="payment-method" style="padding: 10px;">
                        <i class="fab fa-cc-mastercard payment-icon"></i>
                    </div>
                    <div class="payment-method" style="padding: 10px;">
                        <i class="fab fa-cc-paypal payment-icon"></i>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Shopping Cart -->
    <div class="cart-modal" id="cartModal">
        <div class="cart-header">
            <h2>Your Cart</h2>
            <button class="close-modal">&times;</button>
        </div>
        <div class="cart-items" id="cartItems">
            <!-- Cart items will be added here dynamically -->
            <p id="emptyCartMessage">Your cart is empty</p>
        </div>
        <div class="cart-footer">
            <div class="cart-total">
                <span>Total:</span>
                <span id="cartTotal">$0.00</span>
            </div>
            <button class="btn" style="width: 100%;" id="checkoutBtn">Proceed to Checkout</button>
        </div>
    </div>

    <!-- Admin Dashboard -->
    <div class="admin-dashboard" id="adminDashboard">
        <div class="dashboard-header">
            <h2>Developer Dashboard</h2>
            <button class="close-modal">&times;</button>
        </div>
        <div class="dashboard-content">
            <div class="dashboard-section">
                <h3>Platform Statistics</h3>
                <p>Total Users: 1,250 | Total Sellers: 320 | Total Services: 890</p>
                <button class="btn btn-admin">View Full Analytics</button>
            </div>
            
            <div class="dashboard-section">
                <h3>Manage Services</h3>
                <div class="service-list" id="adminServiceList">
                    <!-- Services will be added dynamically -->
                </div>
            </div>
        </div>
    </div>

    <!-- Seller Dashboard -->
    <div class="seller-dashboard" id="sellerDashboard">
        <div class="dashboard-header">
            <h2>Seller Dashboard</h2>
            <button class="close-modal">&times;</button>
        </div>
        <div class="dashboard-content">
            <div class="dashboard-section">
                <h3>My Services</h3>
                <div class="service-list" id="sellerServiceList">
                    <!-- Services will be added dynamically -->
                    <div class="service-item">
                        <h4>Professional Logo Design</h4>
                        <p>I will design a unique and modern logo for your brand.</p>
                        <div class="service-actions">
                            <button class="btn btn-seller">Edit</button>
                            <button class="btn btn-outline">View Orders</button>
                        </div>
                    </div>
                </div>
                <button class="btn btn-seller" style="margin-top: 1rem;">
                    <i class="fas fa-plus"></i> Add New Service
                </button>
            </div>
            
            <div class="dashboard-section">
                <h3>Recent Orders</h3>
                <p>You have 3 pending orders and 12 completed orders.</p>
                <button class="btn btn-outline">View All Orders</button>
            </div>
            
            <div class="dashboard-section">
                <h3>Earnings</h3>
                <p>Total Earnings: $1,250 | This Month: $320</p>
                <button class="btn btn-seller">Withdraw Funds</button>
            </div>
        </div>
    </div>

    <script>
        // DOM Elements
        const userIcon = document.getElementById('userIcon');
        const adminIcon = document.getElementById('adminIcon');
        const sellerIcon = document.getElementById('sellerIcon');
        const cartIcon = document.getElementById('cartIcon');
        const loginModal = document.getElementById('loginModal');
        const registerModal = document.getElementById('registerModal');
        const sellerRegisterModal = document.getElementById('sellerRegisterModal');
        const createServiceModal = document.getElementById('createServiceModal');
        const paymentModal = document.getElementById('paymentModal');
        const cartModal = document.getElementById('cartModal');
        const adminDashboard = document.getElementById('adminDashboard');
        const sellerDashboard = document.getElementById('sellerDashboard');
        const closeModalButtons = document.querySelectorAll('.close-modal');
        const showRegister = document.getElementById('showRegister');
        const showLogin = document.getElementById('showLogin');
        const showSellerRegister = document.getElementById('showSellerRegister');
        const showSellerLogin = document.getElementById('showSellerLogin');
        const sendVerification = document.getElementById('sendVerification');
        const customerLoginBtn = document.getElementById('customerLoginBtn');
        const sellerLoginBtn = document.getElementById('sellerLoginBtn');
        const developerLoginBtn = document.getElementById('developerLoginBtn');
        const customerLoginForm = document.getElementById('customerLoginForm');
        const sellerLoginForm = document.getElementById('sellerLoginForm');
        const developerLoginForm = document.getElementById('developerLoginForm');
        const createServiceBtn = document.getElementById('createServiceBtn');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const paymentTotal = document.getElementById('paymentTotal');
        const cartCount = document.querySelector('.cart-count');
        const emptyCartMessage = document.getElementById('emptyCartMessage');
        const checkoutBtn = document.getElementById('checkoutBtn');
        const completePayment = document.getElementById('completePayment');
        const devSuccessMessage = document.getElementById('devSuccessMessage');
        const createServiceForm = document.getElementById('createServiceForm');

        // Cart data
        let cart = [];
        let userType = null; // 'customer', 'seller', 'developer'

        // Event Listeners
        userIcon.addEventListener('click', () => {
            loginModal.style.display = 'flex';
        });

        adminIcon.addEventListener('click', () => {
            adminDashboard.style.display = 'block';
        });

        sellerIcon.addEventListener('click', () => {
            sellerDashboard.style.display = 'block';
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
                paymentModal.style.display = 'none';
                cartModal.style.display = 'none';
                adminDashboard.style.display = 'none';
                sellerDashboard.style.display = 'none';
            });
        });

        // Login type selection
        customerLoginBtn.addEventListener('click', () => {
            customerLoginBtn.classList.add('active');
            sellerLoginBtn.classList.remove('active');
            developerLoginBtn.classList.remove('active');
            customerLoginForm.style.display = 'block';
            sellerLoginForm.style.display = 'none';
            developerLoginForm.style.display = 'none';
        });

        sellerLoginBtn.addEventListener('click', () => {
            sellerLoginBtn.classList.add('active');
            customerLoginBtn.classList.remove('active');
            developerLoginBtn.classList.remove('active');
            sellerLoginForm.style.display = 'block';
            customerLoginForm.style.display = 'none';
            developerLoginForm.style.display = 'none';
        });

        developerLoginBtn.addEventListener('click', () => {
            developerLoginBtn.classList.add('active');
            customerLoginBtn.classList.remove('active');
            sellerLoginBtn.classList.remove('active');
            developerLoginForm.style.display = 'block';
            customerLoginForm.style.display = 'none';
            sellerLoginForm.style.display = 'none';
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
            // Show customer login by default
            customerLoginBtn.click();
        });

        showSellerRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            sellerRegisterModal.style.display = 'flex';
        });

        showSellerLogin.addEventListener('click', (e) => {
            e.preventDefault();
            sellerRegisterModal.style.display = 'none';
            loginModal.style.display = 'flex';
            sellerLoginBtn.click();
        });

        createServiceBtn.addEventListener('click', () => {
            if (userType === 'seller') {
                createServiceModal.style.display = 'flex';
            } else {
                alert('Please login as a seller to create services');
                loginModal.style.display = 'flex';
                sellerLoginBtn.click();
            }
        });

        sendVerification.addEventListener('click', (e) => {
            e.preventDefault();
            // Simulate sending verification code
            devSuccessMessage.style.display = 'block';
            setTimeout(() => {
                alert('Verification code has been sent to techaxiom0@gmail.com');
            }, 1000);
        });

        // Add to Cart functionality
        addToCartButtons.forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                const name = button.getAttribute('data-name');
                const price = parseFloat(button.getAttribute('data-price'));
                
                addToCart(id, name, price);
            });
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

        // Complete payment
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
            cart = [];
            updateCart();
            paymentModal.style.display = 'none';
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
                alert('Welcome back, Seller!');
            } else {
                alert('Please enter valid credentials');
            }
        });

        // Developer login form
        developerLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('devEmail').value;
            const password = document.getElementById('devPassword').value;
            const code = document.getElementById('devCode').value;
            
            // Check if it's the developer account
            if (email === 'techaxiom0@gmail.com' && password === 'dev123' && code === '123456') {
                userType = 'developer';
                userIcon.style.display = 'none';
                adminIcon.style.display = 'block';
                loginModal.style.display = 'none';
                adminDashboard.style.display = 'block';
                alert('Welcome back, Developer!');
            } else {
                alert('Invalid credentials or verification code');
            }
        });

        // Seller registration form
        document.getElementById('sellerRegisterForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sellerRegisterName').value;
            const email = document.getElementById('sellerRegisterEmail').value;
            const password = document.getElementById('sellerRegisterPassword').value;
            const confirm = document.getElementById('sellerRegisterConfirm').value;
            const skills = document.getElementById('sellerSkills').value;
            
            if (password !== confirm) {
                alert('Passwords do not match');
                return;
            }
            
            userType = 'seller';
            userIcon.style.display = 'none';
            sellerIcon.style.display = 'block';
            sellerRegisterModal.style.display = 'none';
            sellerDashboard.style.display = 'block';
            alert(`Welcome ${name}! Your seller account has been created successfully.`);
        });

        // Create service form
        createServiceForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('serviceTitle').value;
            const category = document.getElementById('serviceCategory').value;
            const description = document.getElementById('serviceDescription').value;
            const price = document.getElementById('servicePrice').value;
            const delivery = document.getElementById('serviceDelivery').value;
            const revisions = document.getElementById('serviceRevisions').value;
            
            // Add service to the seller dashboard
            const sellerServiceList = document.getElementById('sellerServiceList');
            const serviceItem = document.createElement('div');
            serviceItem.className = 'service-item';
            serviceItem.innerHTML = `
                <h4>${title}</h4>
                <p>${description}</p>
                <div class="service-actions">
                    <button class="btn btn-seller">Edit</button>
                    <button class="btn btn-outline">View Orders</button>
                </div>
            `;
            sellerServiceList.appendChild(serviceItem);
            
            // Reset form
            createServiceForm.reset();
            createServiceModal.style.display = 'none';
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

        // Cart Functions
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
            if (e.target === paymentModal) {
                paymentModal.style.display = 'none';
            }
        });
    </script>
</body>
</html>
