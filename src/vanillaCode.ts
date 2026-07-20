/* ==========================================================================
   CHRONO LANDING - VANILLA SOURCE CODE STRINGS FOR THE HUB
   ========================================================================== */

export const vanillaIndexHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chrono Landing - Premium SaaS Landing Page</title>
    <!-- Google Fonts Poppins -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="style.css">
</head>
<body class="dark-theme">
    <!-- Scroll Progress Bar -->
    <div id="scroll-progress"></div>

    <!-- Floating Background Blobs -->
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>

    <!-- Fixed Header / Navigation Bar -->
    <header id="header">
        <div class="nav-container">
            <a href="#home" class="logo">
                <div class="logo-icon">
                    <i class="fa-solid fa-hourglass-half"></i>
                </div>
                <span>Chrono<span>Landing</span></span>
            </a>

            <!-- Mobile Hamburger Menu Toggle -->
            <button class="mobile-toggle" aria-label="Toggle Navigation Menu">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>

            <!-- Navigation Links -->
            <nav class="nav-menu">
                <ul>
                    <li><a href="#home" class="nav-link active">Home</a></li>
                    <li><a href="#features" class="nav-link">Features</a></li>
                    <li><a href="#about" class="nav-link">About</a></li>
                    <li><a href="#services" class="nav-link">Services</a></li>
                    <li><a href="#testimonials" class="nav-link">Testimonials</a></li>
                    <li><a href="#contact" class="nav-link">Contact</a></li>
                </ul>
            </nav>

            <!-- Right Navbar Utilities (Theme Toggle & CTA) -->
            <div class="nav-utils">
                <button id="theme-toggle" aria-label="Toggle Light/Dark Theme">
                    <i class="fa-solid fa-moon"></i>
                </button>
                <a href="#contact" class="nav-cta">Get Started</a>
            </div>
        </div>
    </header>

    <main>
        <!-- Hero Section -->
        <section id="home" class="hero-section">
            <div class="container hero-container">
                <div class="hero-content">
                    <div class="badge">
                        <span class="badge-dot"></span>
                        Task 1: Premium Landing Page
                    </div>
                    <h1>
                        Optimize Your SaaS <br>
                        <span class="gradient-text">Operations with </span> <br>
                        <span class="typing-effect" id="typing-text"></span>
                    </h1>
                    <p class="hero-subtitle">
                        Empower your team with a high-performance productivity workspace. Streamline workflows, analyze real-time execution speeds, and manage timeline resources inside a stunning glassmorphism hub.
                    </p>
                    <div class="hero-ctas">
                        <a href="#contact" class="btn btn-primary">
                            <span>Get Started Free</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                        <a href="#features" class="btn btn-secondary">
                            <i class="fa-solid fa-circle-play"></i>
                            <span>Explore Features</span>
                        </a>
                    </div>
                </div>

                <!-- Animated Dashboard Mockup/Illustration -->
                <div class="hero-graphics">
                    <div class="dashboard-wrapper">
                        <!-- Custom high-fidelity inline SVG dashboard mock -->
                        <svg class="dashboard-svg" viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg">
                            <!-- Background Panel -->
                            <rect width="500" height="350" rx="12" fill="rgba(10, 15, 30, 0.6)" stroke="rgba(255,255,255,0.08)" stroke-width="1.5" />
                            <!-- Browser/Mac bar -->
                            <circle cx="20" cy="18" r="5" fill="#EF4444" />
                            <circle cx="35" cy="18" r="5" fill="#F59E0B" />
                            <circle cx="50" cy="18" r="5" fill="#10B981" />
                            <!-- Navigation panel -->
                            <line x1="10" y1="35" x2="490" y2="35" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
                            <!-- Sidebar -->
                            <rect x="10" y="45" width="80" height="295" rx="6" fill="rgba(255,255,255,0.02)" />
                            <rect x="20" y="55" width="60" height="8" rx="4" fill="rgba(56, 189, 248, 0.4)" />
                            <rect x="20" y="75" width="50" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                            <rect x="20" y="95" width="45" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                            <rect x="20" y="115" width="55" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
                            <!-- Charts -->
                            <!-- Chart 1: Curved Line Chart -->
                            <rect x="100" y="45" width="240" height="150" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" />
                            <text x="115" y="65" font-family="Poppins" font-size="10" fill="rgba(255,255,255,0.6)" font-weight="500">Resource Ingestion</text>
                            <path d="M 115 150 Q 150 90 190 120 T 270 70 T 325 110" fill="none" stroke="url(#blue-gradient)" stroke-width="3" stroke-linecap="round" />
                            <!-- Chart Gridlines -->
                            <line x1="115" y1="160" x2="325" y2="160" stroke="rgba(255,255,255,0.1)" />
                            <!-- Chart 2: Circular Ring -->
                            <rect x="350" y="45" width="140" height="150" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" />
                            <text x="365" y="65" font-family="Poppins" font-size="10" fill="rgba(255,255,255,0.6)" font-weight="500">Workspace Status</text>
                            <circle cx="420" cy="120" r="35" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="8" />
                            <circle cx="420" cy="120" r="35" fill="none" stroke="url(#indigo-gradient)" stroke-width="8" stroke-dasharray="220" stroke-dashoffset="60" stroke-linecap="round" />
                            <!-- List View -->
                            <rect x="100" y="205" width="390" height="135" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" />
                            <text x="115" y="225" font-family="Poppins" font-size="10" fill="rgba(255,255,255,0.6)" font-weight="500">Live Server Thread Execution</text>
                            <!-- List Items -->
                            <g transform="translate(115, 235)">
                                <circle cx="5" cy="10" r="4" fill="#38BDF8" />
                                <rect x="20" y="6" width="180" height="8" rx="4" fill="rgba(255,255,255,0.15)" />
                                <rect x="310" y="6" width="50" height="8" rx="4" fill="rgba(56, 189, 248, 0.2)" />
                            </g>
                            <g transform="translate(115, 265)">
                                <circle cx="5" cy="10" r="4" fill="#6366F1" />
                                <rect x="20" y="6" width="140" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
                                <rect x="310" y="6" width="50" height="8" rx="4" fill="rgba(99, 102, 241, 0.2)" />
                            </g>
                            <g transform="translate(115, 295)">
                                <circle cx="5" cy="10" r="4" fill="#10B981" />
                                <rect x="20" y="6" width="220" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
                                <rect x="310" y="6" width="50" height="8" rx="4" fill="rgba(16, 185, 129, 0.2)" />
                            </g>
                            <!-- Gradients Definition -->
                            <defs>
                                <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stop-color="#38BDF8" />
                                    <stop offset="100%" stop-color="#22D3EE" />
                                </linearGradient>
                                <linearGradient id="indigo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stop-color="#6366F1" />
                                    <stop offset="100%" stop-color="#38BDF8" />
                                </linearGradient>
                            </defs>
                        </svg>

                        <!-- Floating Widgets -->
                        <div class="floating-card widget-1 card-hover">
                            <div class="widget-icon primary-glow">
                                <i class="fa-solid fa-chart-line"></i>
                            </div>
                            <div class="widget-info">
                                <h4>Analytics</h4>
                                <p>99.8% Speedup</p>
                            </div>
                        </div>

                        <div class="floating-card widget-2 card-hover">
                            <div class="widget-icon secondary-glow">
                                <i class="fa-solid fa-shield-halved"></i>
                            </div>
                            <div class="widget-info">
                                <h4>Secure Guard</h4>
                                <p>SSL Authenticated</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Feature Section -->
        <section id="features" class="section">
            <div class="container">
                <div class="section-header reveal">
                    <span class="section-tag">Core Features</span>
                    <h2>Engineered for High Performance</h2>
                    <p>Unlock robust capabilities built on modular layouts, low execution latencies, and modern micro-animations.</p>
                </div>

                <div class="grid grid-3">
                    <div class="feature-card reveal card-hover">
                        <div class="feature-icon">
                            <i class="fa-solid fa-bolt"></i>
                        </div>
                        <h3>Lightning Execution</h3>
                        <p>Perform multi-threaded background actions with speeds exceeding typical hosting containers by over 300%.</p>
                    </div>

                    <div class="feature-card reveal card-hover" style="transition-delay: 0.1s;">
                        <div class="feature-icon">
                            <i class="fa-solid fa-cubes"></i>
                        </div>
                        <h3>Glassmorphic Panel</h3>
                        <p>Beautiful, eye-safe frosted interface layers that align naturally on any device screen size or dynamic display.</p>
                    </div>

                    <div class="feature-card reveal card-hover" style="transition-delay: 0.2s;">
                        <div class="feature-icon">
                            <i class="fa-solid fa-chart-pie"></i>
                        </div>
                        <h3>Live Telemetry</h3>
                        <p>View detailed visual statistics, process queues, and workspace health via direct local analytics integrations.</p>
                    </div>

                    <div class="feature-card reveal card-hover">
                        <div class="feature-icon">
                            <i class="fa-solid fa-palette"></i>
                        </div>
                        <h3>Theme Adaptive</h3>
                        <p>Switch between light and dark themes smoothly. Colors and contrast values adapt dynamically to your eye health.</p>
                    </div>

                    <div class="feature-card reveal card-hover" style="transition-delay: 0.1s;">
                        <div class="feature-icon">
                            <i class="fa-solid fa-arrows-spin"></i>
                        </div>
                        <h3>Automated Sync</h3>
                        <p>Synchronize your pipeline files, operational configurations, and custom data states instantaneously.</p>
                    </div>

                    <div class="feature-card reveal card-hover" style="transition-delay: 0.2s;">
                        <div class="feature-icon">
                            <i class="fa-solid fa-fingerprint"></i>
                        </div>
                        <h3>Security Vault</h3>
                        <p>Secure workspace entries and connection keys with advanced modern client-side cryptographic structures.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="section alt-bg">
            <div class="container grid grid-2">
                <div class="about-content reveal">
                    <span class="section-tag">About Chrono</span>
                    <h2>Redefining Workspaces</h2>
                    <p class="lead">Chrono Landing represents the next evolution of visual design in business operations software. We build elegant and lightning-fast developer components.</p>
                    <p>Designed with micro-interactions, clean glassmorphic panels, and robust dark layouts, Chrono allows organizations to enjoy state-of-the-art dashboards while eliminating standard clutter.</p>
                    
                    <div class="stats-container">
                        <div class="stat-item">
                            <div class="stat-number" data-target="12">0</div>
                            <div class="stat-label">Years Experience</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number" data-target="450">0</div>
                            <div class="stat-label">Projects Completed</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number" data-target="99">0</div>
                            <div class="stat-label">Happy Clients %</div>
                        </div>
                    </div>
                </div>

                <div class="about-graphics reveal" style="transition-delay: 0.2s;">
                    <div class="about-card-wrapper">
                        <svg class="about-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                            <rect x="10" y="10" width="380" height="380" rx="20" fill="rgba(10, 15, 30, 0.4)" stroke="rgba(255,255,255,0.05)" stroke-width="1.5" />
                            <g stroke="rgba(255,255,255,0.02)" stroke-width="1">
                                <line x1="50" y1="10" x2="50" y2="390" /><line x1="100" y1="10" x2="100" y2="390" /><line x1="150" y1="10" x2="150" y2="390" /><line x1="200" y1="10" x2="200" y2="390" /><line x1="250" y1="10" x2="250" y2="390" /><line x1="300" y1="10" x2="300" y2="390" /><line x1="350" y1="10" x2="350" y2="390" />
                                <line x1="10" y1="50" x2="390" y2="50" /><line x1="10" y1="100" x2="390" y2="100" /><line x1="10" y1="150" x2="390" y2="150" /><line x1="10" y1="200" x2="390" y2="200" /><line x1="10" y1="250" x2="390" y2="250" /><line x1="10" y1="300" x2="390" y2="300" /><line x1="10" y1="350" x2="390" y2="350" />
                            </g>
                            <circle cx="200" cy="200" r="90" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1.5" />
                            <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(56, 189, 248, 0.15)" stroke-width="2" stroke-dasharray="10 15" />
                            <polygon points="200,140 250,170 240,240 160,240 150,170" fill="rgba(99, 102, 241, 0.2)" stroke="#6366F1" stroke-width="2" />
                            <circle cx="200" cy="140" r="5" fill="#38BDF8" /><circle cx="250" cy="170" r="5" fill="#38BDF8" /><circle cx="240" cy="240" r="5" fill="#22D3EE" /><circle cx="160" cy="240" r="5" fill="#22D3EE" /><circle cx="150" cy="170" r="5" fill="#6366F1" />
                            <g transform="translate(40, 280)">
                                <rect width="130" height="70" rx="10" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
                                <text x="15" y="25" font-family="Poppins" font-size="11" fill="rgba(255,255,255,0.8)" font-weight="600">Growth Index</text>
                                <text x="15" y="48" font-family="Poppins" font-size="16" fill="#38BDF8" font-weight="700">+148%</text>
                            </g>
                        </svg>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Section -->
        <section id="services" class="section">
            <div class="container">
                <div class="section-header reveal">
                    <span class="section-tag">Premium Services</span>
                    <h2>Tailored SaaS Services</h2>
                    <p>We supply continuous enterprise engineering solutions built with next-gen responsiveness and modular structures.</p>
                </div>

                <div class="grid grid-3">
                    <div class="service-card reveal card-hover">
                        <div class="service-icon secondary-glow">
                            <i class="fa-solid fa-server"></i>
                        </div>
                        <h3>Cloud Deployment</h3>
                        <p>Direct hosting on redundant Edge containers. Instant global scale, full routing flexibility, and automated load balancing.</p>
                        <ul class="service-list">
                            <li><i class="fa-solid fa-check"></i> Edge API Routing</li>
                            <li><i class="fa-solid fa-check"></i> Redundant Databases</li>
                            <li><i class="fa-solid fa-check"></i> 99.99% Guaranteed SLA</li>
                        </ul>
                    </div>

                    <div class="service-card reveal card-hover" style="transition-delay: 0.1s;">
                        <div class="service-icon primary-glow">
                            <i class="fa-solid fa-chart-line"></i>
                        </div>
                        <h3>Operation Analytics</h3>
                        <p>Analyze pipeline speeds, query latencies, workspace capacities, and visual charts directly within our centralized suite.</p>
                        <ul class="service-list">
                            <li><i class="fa-solid fa-check"></i> Live Stream Queues</li>
                            <li><i class="fa-solid fa-check"></i> Custom Dashboards</li>
                            <li><i class="fa-solid fa-check"></i> Telemetry Logs Export</li>
                        </ul>
                    </div>

                    <div class="service-card reveal card-hover" style="transition-delay: 0.2s;">
                        <div class="service-icon accent-glow">
                            <i class="fa-solid fa-user-gear"></i>
                        </div>
                        <h3>Custom Engineering</h3>
                        <p>Integrate our secure core system into your preexisting operational tools with standard web API connection protocols.</p>
                        <ul class="service-list">
                            <li><i class="fa-solid fa-check"></i> SDK Code Toolkits</li>
                            <li><i class="fa-solid fa-check"></i> Dedicated Tech Support</li>
                            <li><i class="fa-solid fa-check"></i> Custom Schema Configs</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="section alt-bg">
            <div class="container">
                <div class="section-header reveal">
                    <span class="section-tag">Client Reviews</span>
                    <h2>Trusted globally by creators</h2>
                    <p>Read what verified system administrators, SaaS engineers, and project leads have to say about the Chrono Landing.</p>
                </div>

                <div class="testimonial-slider reveal">
                    <div class="testimonial-track" id="testimonial-track">
                        <div class="testimonial-card glass-panel">
                            <div class="stars">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                            </div>
                            <p class="testimonial-text">"Chrono Landing completely revolutionized how we showcase our internal tools. The glassmorphism aesthetics and performance have been a game-changer for our pitch presentations."</p>
                            <div class="user-meta">
                                <div class="avatar-fallback" style="background: linear-gradient(135deg, #38BDF8, #6366F1);">AM</div>
                                <div class="user-info">
                                    <h4>Alexander Miller</h4>
                                    <span>DevOps Engineer, CloudSync</span>
                                </div>
                            </div>
                        </div>

                        <div class="testimonial-card glass-panel">
                            <div class="stars">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                            </div>
                            <p class="testimonial-text">"The responsive fixed navbar and fast-loading SVG diagrams are absolutely brilliant. It looks incredibly professional and clean, fitting our brand identity seamlessly."</p>
                            <div class="user-meta">
                                <div class="avatar-fallback" style="background: linear-gradient(135deg, #6366F1, #22D3EE);">SL</div>
                                <div class="user-info">
                                    <h4>Sophia Laurent</h4>
                                    <span>Product Manager, ApexDesign</span>
                                </div>
                            </div>
                        </div>

                        <div class="testimonial-card glass-panel">
                            <div class="stars">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
                            </div>
                            <p class="testimonial-text">"We saw a noticeable jump in user engagement after adopting Chrono's design framework. The attention to spacing, colors, and microscopic transitions is top tier."</p>
                            <div class="user-meta">
                                <div class="avatar-fallback" style="background: linear-gradient(135deg, #22D3EE, #38BDF8);">JK</div>
                                <div class="user-info">
                                    <h4>Jason Kincaid</h4>
                                    <span>Lead Architect, QuantOS</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="slider-controls">
                        <button class="slider-btn prev" id="slider-prev" aria-label="Previous Testimonial">
                            <i class="fa-solid fa-chevron-left"></i>
                        </button>
                        <div class="slider-dots" id="slider-dots">
                            <span class="dot active"></span><span class="dot"></span><span class="dot"></span>
                        </div>
                        <button class="slider-btn next" id="slider-next" aria-label="Next Testimonial">
                            <i class="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="section">
            <div class="container grid grid-2">
                <div class="contact-info reveal">
                    <span class="section-tag">Get in Touch</span>
                    <h2>Ready to get started?</h2>
                    <p>Have an inquiry or want to integrate Chrono with your current workspace stack? Fill out the contact form, and our tech support representatives will reach out in under 24 hours.</p>
                    
                    <div class="info-list">
                        <div class="info-item">
                            <div class="info-icon"><i class="fa-solid fa-envelope"></i></div>
                            <div class="info-text">
                                <span>Email Us</span>
                                <p>support@chronolanding.io</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <div class="info-icon"><i class="fa-solid fa-location-dot"></i></div>
                            <div class="info-text">
                                <span>Headquarters</span>
                                <p>San Francisco, Tech District, Suite 104</p>
                            </div>
                        </div>
                        <div class="info-item">
                            <div class="info-icon"><i class="fa-solid fa-phone"></i></div>
                            <div class="info-text">
                                <span>Direct Support</span>
                                <p>+1 (800) 555-CHRONO</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="contact-card-container reveal" style="transition-delay: 0.2s;">
                    <div class="contact-form-card glass-panel">
                        <form id="contact-form" novalidate>
                            <div class="form-group">
                                <label for="name">Full Name</label>
                                <div class="input-wrapper">
                                    <i class="fa-regular fa-user"></i>
                                    <input type="text" id="name" name="name" placeholder="John Doe" required>
                                </div>
                                <span class="error-msg" id="name-error">Please enter your full name.</span>
                            </div>

                            <div class="form-group">
                                <label for="email">Email Address</label>
                                <div class="input-wrapper">
                                    <i class="fa-regular fa-envelope"></i>
                                    <input type="email" id="email" name="email" placeholder="john@example.com" required>
                                </div>
                                <span class="error-msg" id="email-error">Please enter a valid email address.</span>
                            </div>

                            <div class="form-group">
                                <label for="subject">Subject</label>
                                <div class="input-wrapper">
                                    <i class="fa-regular fa-comment-dots"></i>
                                    <input type="text" id="subject" name="subject" placeholder="Interpreting Internship Task 1" required>
                                </div>
                                <span class="error-msg" id="subject-error">Please specify a subject.</span>
                            </div>

                            <div class="form-group">
                                <label for="message">Message</label>
                                <textarea id="message" name="message" rows="4" placeholder="Hi Chrono Team, I would like to know..." required></textarea>
                                <span class="error-msg" id="message-error">Your message must be at least 15 characters long.</span>
                            </div>

                            <button type="submit" class="btn btn-primary submit-btn">
                                <span>Send Message</span>
                                <i class="fa-solid fa-paper-plane"></i>
                            </button>
                        </form>

                        <div class="form-success" id="form-success">
                            <div class="success-icon"><i class="fa-solid fa-circle-check"></i></div>
                            <h3>Message Sent Successfully!</h3>
                            <p>Thank you for reaching out. A Chrono representative will contact you shortly.</p>
                            <button type="button" class="btn btn-secondary" id="success-close-btn">Send Another Message</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer Section -->
    <footer id="footer">
        <div class="container footer-container">
            <div class="footer-brand">
                <a href="#home" class="logo">
                    <div class="logo-icon"><i class="fa-solid fa-hourglass-half"></i></div>
                    <span>Chrono<span>Landing</span></span>
                </a>
                <p>Creating highly responsive, glassmorphic environments designed to enhance operational agility and SaaS performance metric visibility.</p>
                <div class="social-icons">
                    <a href="#" aria-label="Follow Chrono on LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
                    <a href="#" aria-label="Follow Chrono on Twitter/X"><i class="fa-brands fa-x-twitter"></i></a>
                    <a href="#" aria-label="Follow Chrono on GitHub"><i class="fa-brands fa-github"></i></a>
                    <a href="#" aria-label="Follow Chrono on YouTube"><i class="fa-brands fa-youtube"></i></a>
                </div>
            </div>

            <div class="footer-links">
                <h4>Sitemap Links</h4>
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#about">About Chrono</a></li>
                    <li><a href="#services">Our Services</a></li>
                    <li><a href="#testimonials">Client Stories</a></li>
                    <li><a href="#contact">Contact Hub</a></li>
                </ul>
            </div>

            <div class="footer-legal">
                <h4>Legal & Task Info</h4>
                <p class="task-info"><strong>Course:</strong> SkillCraft Internship</p>
                <p class="task-info"><strong>Assignment:</strong> Interactive Landing Page</p>
                <p class="task-info"><strong>Platform:</strong> Web Frontend Engine</p>
                <ul>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms of Use</a></li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            <div class="container footer-bottom-container">
                <p>&copy; 2026 Chrono Landing. SkillCraft Internship Task 1 assignment. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- Back to Top Button -->
    <button id="back-to-top" aria-label="Scroll back to top">
        <i class="fa-solid fa-arrow-up"></i>
    </button>

    <!-- Custom Script -->
    <script src="script.js"></script>
</body>
</html>`;

export const vanillaStyleCSS = `/* ==========================================================================
   CHRONO LANDING - PREMIUM GLASSMORPHISM SaaS LANDING PAGE
   SkillCraft Technology Internship Task 1
   ========================================================================== */

/* --- CSS VARIABLES & THEMING --- */
:root {
    /* Fonts */
    --font-primary: 'Poppins', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;

    /* Color Palette - Dark Theme (Default) */
    --bg-color: #050816;
    --text-color: #f1f5f9;
    --text-secondary: #94a3b8;
    --primary-color: #38bdf8;
    --primary-glow: rgba(56, 189, 248, 0.3);
    --secondary-color: #6366f1;
    --secondary-glow: rgba(99, 102, 241, 0.3);
    --accent-color: #22d3ee;
    --accent-glow: rgba(34, 211, 238, 0.3);

    /* Glassmorphism Specs */
    --glass-bg: rgba(255, 255, 255, 0.04);
    --glass-border: rgba(255, 255, 255, 0.08);
    --glass-blur: blur(18px);
    --card-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    --hover-shadow: 0 20px 40px -10px rgba(56, 189, 248, 0.25);
    
    /* Layout Sizes */
    --border-radius: 18px;
    --header-height: 80px;
    --transition-speed: 0.4s;
    --ease-elastic: cubic-bezier(0.175, 0.885, 0.32, 1.275);
    --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);
}

/* --- LIGHT THEME OVERRIDES --- */
body.light-theme {
    --bg-color: #f8fafc;
    --text-color: #0f172a;
    --text-secondary: #475569;
    --primary-color: #0284c7;
    --primary-glow: rgba(2, 132, 199, 0.2);
    --secondary-color: #4f46e5;
    --secondary-glow: rgba(79, 70, 229, 0.2);
    --accent-color: #0891b2;
    --accent-glow: rgba(8, 145, 178, 0.2);

    /* Glassmorphism for Light Theme */
    --glass-bg: rgba(15, 23, 42, 0.03);
    --glass-border: rgba(15, 23, 42, 0.08);
    --card-shadow: 0 8px 32px 0 rgba(15, 23, 42, 0.08);
    --hover-shadow: 0 20px 40px -10px rgba(79, 70, 229, 0.15);
}

/* --- RESET & BASIC STYLES --- */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
    overflow-x: hidden;
}

body {
    font-family: var(--font-primary);
    background-color: var(--bg-color);
    color: var(--text-color);
    line-height: 1.6;
    overflow-x: hidden;
    transition: background-color var(--transition-speed) ease, color var(--transition-speed) ease;
}

.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
}

/* --- GRID SYSTEM --- */
.grid {
    display: grid;
    gap: 24px;
}

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }

/* --- FLOATING BACKGROUND BLOBS --- */
.blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    z-index: -1;
    pointer-events: none;
    opacity: 0.25;
    animation: blobPulse 10s ease-in-out infinite alternate;
}

.blob-1 { top: 5%; left: 10%; width: 350px; height: 350px; background: var(--primary-color); }
.blob-2 { top: 35%; right: 15%; width: 400px; height: 400px; background: var(--secondary-color); animation-delay: -3s; }
.blob-3 { bottom: 10%; left: 20%; width: 300px; height: 300px; background: var(--accent-color); animation-delay: -6s; }

@keyframes blobPulse {
    0% { transform: scale(1) translate(0, 0); opacity: 0.2; }
    100% { transform: scale(1.15) translate(30px, -20px); opacity: 0.35; }
}

/* --- SCROLL PROGRESS BAR --- */
#scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color), var(--accent-color));
    z-index: 1000;
    width: 0%;
    transition: width 0.1s linear;
}

/* --- HEADER & FIXED NAVIGATION --- */
#header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: var(--header-height);
    display: flex;
    align-items: center;
    z-index: 999;
    transition: all var(--transition-speed) var(--ease-smooth);
    border-bottom: 1px solid transparent;
}

#header.scrolled {
    height: 70px;
    background-color: var(--glass-bg);
    border-bottom: 1px solid var(--glass-border);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--card-shadow);
}

.nav-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--text-color);
    font-weight: 700;
    font-size: 1.4rem;
    transition: transform 0.3s ease;
}

.logo:hover { transform: scale(1.02); }

.logo-icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 1.1rem;
    box-shadow: 0 4px 15px var(--primary-glow);
}

.logo span span {
    background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.nav-menu ul {
    display: flex;
    list-style: none;
    gap: 32px;
}

.nav-link {
    text-decoration: none;
    color: var(--text-secondary);
    font-weight: 500;
    font-size: 0.95rem;
    position: relative;
    padding: 8px 0;
    transition: color 0.3s ease;
}

.nav-link:hover { color: var(--text-color); }

.nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0%;
    height: 2px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    transition: width 0.3s var(--ease-smooth);
    border-radius: 2px;
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-link.active { color: var(--primary-color); }

.nav-utils {
    display: flex;
    align-items: center;
    gap: 20px;
}

#theme-toggle {
    background: none;
    border: none;
    color: var(--text-color);
    font-size: 1.25rem;
    cursor: pointer;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;
}

#theme-toggle:hover {
    background-color: var(--glass-bg);
    color: var(--primary-color);
    transform: rotate(15deg);
}

.nav-cta {
    text-decoration: none;
    color: #fff;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    padding: 10px 22px;
    border-radius: 50px;
    font-weight: 600;
    font-size: 0.9rem;
    box-shadow: 0 4px 20px var(--primary-glow);
    transition: all 0.3s var(--ease-elastic);
}

.nav-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px var(--primary-glow);
}

.mobile-toggle {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 26px;
    height: 20px;
    background: none;
    border: none;
    cursor: pointer;
}

.mobile-toggle .bar {
    width: 100%;
    height: 2px;
    background-color: var(--text-color);
    border-radius: 4px;
    transition: all 0.3s ease-in-out;
}

/* --- HERO SECTION --- */
.hero-section {
    padding-top: calc(var(--header-height) + 40px);
    padding-bottom: 80px;
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
}

.hero-container {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 48px;
    align-items: center;
}

.hero-content { max-width: 620px; }

.badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background-color: var(--glass-bg);
    border: 1px solid var(--glass-border);
    padding: 6px 14px;
    border-radius: 50px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--primary-color);
    margin-bottom: 24px;
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
}

.badge-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: var(--accent-color);
    box-shadow: 0 0 8px var(--accent-color);
    animation: pulse 1.5s infinite alternate;
}

@keyframes pulse {
    0% { transform: scale(1); opacity: 0.6; }
    100% { transform: scale(1.3); opacity: 1; }
}

.hero-content h1 {
    font-size: 3.2rem;
    line-height: 1.15;
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 20px;
}

.gradient-text {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color) 40%, var(--accent-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.typing-effect {
    color: var(--primary-color);
    position: relative;
}

.typing-effect::after {
    content: '|';
    position: absolute;
    right: -10px;
    animation: blinkCursor 0.8s step-end infinite;
}

@keyframes blinkCursor {
    from, to { opacity: 0; }
    50% { opacity: 1; }
}

.hero-subtitle {
    color: var(--text-secondary);
    font-size: 1.05rem;
    margin-bottom: 36px;
    line-height: 1.7;
}

.hero-ctas { display: flex; gap: 16px; }

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 14px 28px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.3s var(--ease-smooth);
    border: none;
}

.btn-primary {
    color: #fff;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    box-shadow: 0 6px 20px var(--primary-glow);
    position: relative;
    overflow: hidden;
}

.btn-primary::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: 0.5s;
}

.btn-primary:hover::before { left: 100%; }

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px var(--primary-glow);
}

.btn-secondary {
    color: var(--text-color);
    background-color: var(--glass-bg);
    border: 1px solid var(--glass-border);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
}

.btn-secondary:hover {
    transform: translateY(-3px);
    background-color: rgba(255, 255, 255, 0.1);
    border-color: var(--primary-color);
}

.hero-graphics { position: relative; display: flex; justify-content: center; }

.dashboard-wrapper {
    position: relative;
    width: 100%;
    max-width: 500px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--border-radius);
    padding: 8px;
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    box-shadow: var(--card-shadow);
    animation: imageFloat 6s ease-in-out infinite;
}

@keyframes imageFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-12px) rotate(0.5deg); }
}

.dashboard-svg { width: 100%; height: auto; display: block; }

.floating-card {
    position: absolute;
    background: rgba(10, 15, 30, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 12px;
    padding: 10px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
    transition: all 0.3s ease;
}

body.light-theme .floating-card {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(15, 23, 42, 0.08);
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
}

.widget-1 { top: 15%; left: -40px; animation: float1 5s ease-in-out infinite alternate; }
.widget-2 { bottom: 10%; right: -30px; animation: float2 5s ease-in-out infinite alternate; }

@keyframes float1 {
    0% { transform: translateY(0); }
    100% { transform: translateY(-15px) translateX(-5px); }
}

@keyframes float2 {
    0% { transform: translateY(0); }
    100% { transform: translateY(12px) translateX(5px); }
}

.widget-icon {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 0.9rem;
}

.widget-icon.primary-glow { background: linear-gradient(135deg, var(--primary-color), var(--accent-color)); box-shadow: 0 0 12px var(--primary-color); }
.widget-icon.secondary-glow { background: linear-gradient(135deg, var(--secondary-color), var(--primary-color)); box-shadow: 0 0 12px var(--secondary-color); }

.floating-card h4 { font-size: 0.8rem; font-weight: 600; margin-bottom: 2px; }
.floating-card p { font-size: 0.7rem; color: var(--text-secondary); font-family: var(--font-mono); }

/* --- COMMON SECTIONS --- */
.section { padding: 100px 0; position: relative; }
.alt-bg { background-color: rgba(255, 255, 255, 0.015); }
body.light-theme .alt-bg { background-color: rgba(15, 23, 42, 0.015); }

.section-header { text-align: center; max-width: 650px; margin: 0 auto 56px auto; }
.section-tag { display: inline-block; text-transform: uppercase; font-size: 0.75rem; font-weight: 700; letter-spacing: 2px; color: var(--primary-color); margin-bottom: 12px; }
.section-header h2 { font-size: 2.2rem; font-weight: 800; margin-bottom: 16px; letter-spacing: -0.5px; }
.section-header p { color: var(--text-secondary); font-size: 1rem; }

.reveal {
    opacity: 0;
    transform: translateY(35px);
    transition: opacity 0.8s var(--ease-smooth), transform 0.8s var(--ease-smooth);
}

.reveal.active { opacity: 1; transform: translateY(0); }

/* --- FEATURES SECTION --- */
.feature-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    padding: 36px 28px;
    border-radius: var(--border-radius);
    transition: all var(--transition-speed) var(--ease-smooth);
}

.feature-icon {
    width: 54px;
    height: 54px;
    border-radius: 12px;
    background: rgba(255,255,255,0.03);
    border: 1px solid var(--glass-border);
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--primary-color);
    font-size: 1.4rem;
    margin-bottom: 24px;
    transition: all var(--transition-speed) ease;
}

body.light-theme .feature-icon { background: rgba(15, 23, 42, 0.03); }

.feature-card h3 { font-size: 1.25rem; font-weight: 600; margin-bottom: 12px; }
.feature-card p { color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6; }

.card-hover:hover {
    transform: translateY(-8px);
    border-color: var(--primary-color);
    box-shadow: var(--hover-shadow);
}

.card-hover:hover .feature-icon {
    color: #fff;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    box-shadow: 0 4px 15px var(--primary-glow);
    border-color: transparent;
}

/* --- ABOUT SECTION --- */
.about-content { display: flex; flex-direction: column; justify-content: center; }
.about-content h2 { font-size: 2.2rem; font-weight: 800; margin-bottom: 18px; }
.about-content .lead { font-size: 1.1rem; color: var(--primary-color); margin-bottom: 16px; font-weight: 500; }
.about-content p { color: var(--text-secondary); margin-bottom: 28px; }

.stats-container { display: flex; gap: 32px; margin-top: 12px; }
.stat-item { flex: 1; }

.stat-number {
    font-size: 2.2rem;
    font-weight: 800;
    background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 4px;
}

.stat-label { font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }

.about-graphics { display: flex; justify-content: center; align-items: center; }

.about-card-wrapper {
    width: 100%;
    max-width: 400px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--border-radius);
    padding: 12px;
    box-shadow: var(--card-shadow);
    animation: imageFloat 6s ease-in-out infinite alternate-reverse;
}

.about-svg { width: 100%; height: auto; display: block; }

/* --- SERVICES SECTION --- */
.service-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    padding: 40px 32px;
    border-radius: var(--border-radius);
    transition: all var(--transition-speed) var(--ease-smooth);
    display: flex;
    flex-direction: column;
}

.service-icon {
    width: 58px;
    height: 58px;
    border-radius: 14px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 1.4rem;
    margin-bottom: 24px;
}

.service-icon.secondary-glow { background: linear-gradient(135deg, var(--secondary-color), var(--primary-color)); box-shadow: 0 4px 15px var(--secondary-glow); }
.service-icon.primary-glow { background: linear-gradient(135deg, var(--primary-color), var(--accent-color)); box-shadow: 0 4px 15px var(--primary-glow); }
.service-icon.accent-glow { background: linear-gradient(135deg, var(--accent-color), var(--secondary-color)); box-shadow: 0 4px 15px var(--accent-glow); }

.service-card h3 { font-size: 1.3rem; font-weight: 600; margin-bottom: 12px; }
.service-card p { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 24px; line-height: 1.6; }
.service-list { list-style: none; margin-top: auto; }

.service-list li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--text-color);
    margin-bottom: 8px;
}

.service-list li i { color: var(--accent-color); font-size: 0.85rem; }

/* --- TESTIMONIALS SECTION --- */
.testimonial-slider { max-width: 850px; margin: 0 auto; position: relative; overflow: hidden; }
.testimonial-track { display: flex; transition: transform var(--transition-speed) var(--ease-smooth); }
.testimonial-card { flex: 0 0 100%; width: 100%; padding: 40px; border-radius: var(--border-radius); text-align: center; }

.stars { display: flex; justify-content: center; gap: 6px; color: var(--primary-color); margin-bottom: 24px; }
.testimonial-text { font-size: 1.15rem; font-style: italic; color: var(--text-color); margin-bottom: 28px; line-height: 1.8; }

.user-meta { display: inline-flex; align-items: center; gap: 14px; text-align: left; }
.avatar-fallback {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-weight: 700;
    font-size: 0.95rem;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.user-info h4 { font-size: 0.95rem; font-weight: 600; }
.user-info span { font-size: 0.78rem; color: var(--text-secondary); }

.slider-controls { display: flex; justify-content: center; align-items: center; gap: 20px; margin-top: 32px; }
.slider-btn {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    color: var(--text-color);
    width: 42px;
    height: 42px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;
}

.slider-btn:hover {
    background-color: var(--primary-color);
    color: #fff;
    border-color: transparent;
    transform: scale(1.05);
}

.slider-dots { display: flex; gap: 8px; }
.dot { width: 8px; height: 8px; border-radius: 50%; background-color: var(--glass-border); cursor: pointer; transition: all 0.3s ease; }
.dot.active { width: 24px; border-radius: 4px; background-color: var(--primary-color); }

/* --- CONTACT SECTION --- */
.contact-info { display: flex; flex-direction: column; justify-content: center; }
.contact-info h2 { font-size: 2.2rem; font-weight: 800; margin-bottom: 18px; }
.contact-info p { color: var(--text-secondary); margin-bottom: 32px; }

.info-list { display: flex; flex-direction: column; gap: 20px; }
.info-item { display: flex; align-items: center; gap: 16px; }

.info-icon {
    width: 46px;
    height: 46px;
    border-radius: 10px;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--primary-color);
    font-size: 1.1rem;
}

.info-text span { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 600; display: block; }
.info-text p { font-size: 0.95rem; font-weight: 500; color: var(--text-color); margin-bottom: 0; }

.contact-card-container { perspective: 1000px; }
.contact-form-card { padding: 36px; border-radius: var(--border-radius); position: relative; overflow: hidden; }

.form-group { margin-bottom: 20px; position: relative; }
.form-group label { display: block; font-size: 0.85rem; font-weight: 500; color: var(--text-color); margin-bottom: 6px; }

.input-wrapper { position: relative; }
.input-wrapper i {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-secondary);
    font-size: 0.95rem;
    pointer-events: none;
    transition: color 0.3s ease;
}

.input-wrapper input,
.form-group textarea {
    width: 100%;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    padding: 12px 14px 12px 42px;
    color: var(--text-color);
    font-family: var(--font-primary);
    font-size: 0.9rem;
    transition: all 0.3s ease;
    outline: none;
}

body.light-theme .input-wrapper input,
body.light-theme .form-group textarea {
    background: rgba(15, 23, 42, 0.01);
}

.form-group textarea { padding-left: 16px; resize: none; }

.input-wrapper input:focus,
.form-group textarea:focus {
    border-color: var(--primary-color);
    background: rgba(255, 255, 255, 0.04);
    box-shadow: 0 0 10px var(--primary-glow);
}

.input-wrapper input:focus + i { color: var(--primary-color); }

.error-msg { display: none; color: #ef4444; font-size: 0.72rem; font-weight: 500; margin-top: 4px; }
.form-group.invalid .error-msg { display: block; }
.form-group.invalid input,
.form-group.invalid textarea { border-color: #ef4444; }

.submit-btn { width: 100%; padding: 12px; display: flex; justify-content: center; align-items: center; gap: 10px; }

.form-success {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(10, 15, 30, 0.98);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 30px;
    text-align: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--transition-speed) ease;
    z-index: 5;
    border-radius: var(--border-radius);
}

body.light-theme .form-success { background-color: rgba(248, 250, 252, 0.98); }
.form-success.active { opacity: 1; pointer-events: auto; }

.success-icon { font-size: 3rem; color: #10b981; margin-bottom: 16px; animation: zoomIn 0.5s var(--ease-elastic); }

@keyframes zoomIn {
    0% { transform: scale(0); }
    100% { transform: scale(1); }
}

.form-success h3 { font-size: 1.4rem; margin-bottom: 10px; }
.form-success p { font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 24px; }

/* --- FOOTER SECTION --- */
#footer { background-color: rgba(0, 0, 0, 0.3); border-top: 1px solid var(--glass-border); padding: 60px 0 0 0; }
.footer-container { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 56px; padding-bottom: 48px; }

.footer-brand p { color: var(--text-secondary); font-size: 0.9rem; margin: 16px 0 24px 0; max-width: 450px; }
.social-icons { display: flex; gap: 12px; }

.social-icons a {
    text-decoration: none;
    color: var(--text-color);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s var(--ease-smooth);
}

.social-icons a:hover {
    color: #fff;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border-color: transparent;
    transform: translateY(-3px) scale(1.05);
}

.footer-links h4, .footer-legal h4 { font-size: 1rem; font-weight: 600; margin-bottom: 20px; }
.footer-links ul { list-style: none; display: flex; flex-direction: column; gap: 12px; }

.footer-links a {
    text-decoration: none;
    color: var(--text-secondary);
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s ease;
}

.footer-links a:hover { color: var(--primary-color); }
.task-info { font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 6px; }
.task-info strong { color: var(--text-color); }

.footer-legal ul { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-top: 20px; }
.footer-legal a { text-decoration: none; color: var(--text-secondary); font-size: 0.85rem; font-weight: 500; transition: color 0.3s ease; }
.footer-legal a:hover { color: var(--primary-color); }

.footer-bottom { border-top: 1px solid var(--glass-border); padding: 24px 0; text-align: center; }
.footer-bottom-container { display: flex; justify-content: center; align-items: center; }
.footer-bottom p { font-size: 0.8rem; color: var(--text-secondary); }

/* --- BACK TO TOP BUTTON --- */
#back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    backdrop-filter: var(--glass-blur);
    -webkit-backdrop-filter: var(--glass-blur);
    color: var(--text-color);
    font-size: 1rem;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s var(--ease-smooth);
    z-index: 99;
}

#back-to-top.active { opacity: 1; visibility: visible; }

#back-to-top:hover {
    background-color: var(--primary-color);
    color: #fff;
    border-color: transparent;
    transform: translateY(-5px);
    box-shadow: 0 5px 15px var(--primary-glow);
}

/* ==========================================================================
   --- RESPONSIVENESS MEDIA QUERIES ---
   ========================================================================== */

@media (max-width: 1024px) {
    .hero-container { grid-template-columns: 1fr; gap: 56px; text-align: center; }
    .hero-content { max-width: 100%; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
    .hero-ctas { justify-content: center; }
    .widget-1 { left: 10px; }
    .widget-2 { right: 10px; }
}

@media (max-width: 992px) {
    .grid-3 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
    :root { --header-height: 70px; }
    .container { padding: 0 16px; }
    .grid-2 { grid-template-columns: 1fr; gap: 40px; }

    .mobile-toggle { display: flex; }

    .nav-menu {
        position: fixed;
        top: var(--header-height);
        left: -100%;
        width: 100%;
        height: calc(100vh - var(--header-height));
        background-color: rgba(5, 8, 22, 0.98);
        backdrop-filter: blur(25px);
        -webkit-backdrop-filter: blur(25px);
        transition: left 0.4s var(--ease-smooth);
        padding: 40px 24px;
        border-top: 1px solid var(--glass-border);
    }

    body.light-theme .nav-menu { background-color: rgba(248, 250, 252, 0.98); }
    .nav-menu.active { left: 0; }
    .nav-menu ul { flex-direction: column; align-items: center; gap: 28px; }
    .nav-link { font-size: 1.15rem; }

    .mobile-toggle.active .bar:nth-child(1) { transform: translateY(9px) rotate(45deg); }
    .mobile-toggle.active .bar:nth-child(2) { opacity: 0; }
    .mobile-toggle.active .bar:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }

    .hero-content h1 { font-size: 2.3rem; }
    .section-header h2, .about-content h2, .contact-info h2 { font-size: 1.8rem; }
    .stats-container { gap: 16px; }
    .stat-number { font-size: 1.8rem; }
    .testimonial-card { padding: 24px; }
    .testimonial-text { font-size: 0.95rem; }
    .footer-container { grid-template-columns: 1fr; gap: 40px; }
}

@media (max-width: 480px) {
    .grid-3 { grid-template-columns: 1fr; }
    .hero-ctas { flex-direction: column; width: 100%; }
    .btn { width: 100%; }
    .logo span { font-size: 1.25rem; }
    .widget-1 { left: -5px; top: 25%; }
    .widget-2 { right: -5px; bottom: 5%; }
    .stats-container { flex-direction: column; align-items: center; text-align: center; gap: 24px; }
}`;

export const vanillaScriptJS = `/* ==========================================================================
   CHRONO LANDING - INTERACTIVE JAVASCRIPT LOGIC
   SkillCraft Technology Internship Task 1
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. STICKY NAVBAR & PROGRESS BAR
       ========================================== */
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header State
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        if (totalHeight > 0) {
            const progress = (scrollY / totalHeight) * 100;
            scrollProgress.style.width = \`\${progress}%\`;
        } else {
            scrollProgress.style.width = '0%';
        }

        // Back To Top Visibility
        if (scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial run on mount

    // Back to Top trigger
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================
       2. LIGHT / DARK THEME TOGGLE
       ========================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
    const body = document.body;

    const savedTheme = localStorage.getItem('chrono-theme') || 'dark';
    
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        if (themeIcon) { themeIcon.className = 'fa-solid fa-sun'; }
    } else {
        body.classList.remove('light-theme');
        if (themeIcon) { themeIcon.className = 'fa-solid fa-moon'; }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            const isLight = body.classList.contains('light-theme');
            localStorage.setItem('chrono-theme', isLight ? 'light' : 'dark');
            if (themeIcon) {
                themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            }
        });
    }

    /* ==========================================
       3. MOBILE NAVIGATION HAMBURGER DRAWER
       ========================================== */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================
       4. HERO TYPING EFFECT
       ========================================== */
    const typingTextElement = document.getElementById('typing-text');
    const phrases = ["SaaS Pipelines.", "Dynamic Interfaces.", "Agile Workspaces.", "High Performance."];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const runTypingEffect = () => {
        if (!typingTextElement) return;
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(runTypingEffect, typingSpeed);
    };

    if (typingTextElement) { runTypingEffect(); }

    /* ==========================================
       5. SCROLL REVEAL OBSERVER
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => { revealObserver.observe(element); });
    } else {
        revealElements.forEach(element => element.classList.add('active'));
    }

    /* ==========================================
       6. ACTIVE NAVIGATION OBSERVER
       ========================================== */
    const sections = document.querySelectorAll('section[id]');
    
    if ('IntersectionObserver' in window) {
        const activeNavObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === \`#\${id}\`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, {
            root: null,
            threshold: 0.5,
            rootMargin: '-80px 0px -30% 0px'
        });

        sections.forEach(section => { activeNavObserver.observe(section); });
    }

    /* ==========================================
       7. STATS ANIMATED COUNTERS
       ========================================== */
    const statsNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        statsNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000;
            const startTime = performance.now();
            
            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentCount = Math.floor(easeProgress * target);
                
                if (target === 99) {
                    stat.textContent = \`\${currentCount}%\`;
                } else if (target === 450) {
                    stat.textContent = \`\${currentCount}+\`;
                } else {
                    stat.textContent = currentCount;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    if (target === 99) {
                        stat.textContent = \`\${target}%\`;
                    } else if (target === 450) {
                        stat.textContent = \`\${target}+\`;
                    } else {
                        stat.textContent = target;
                    }
                }
            };
            requestAnimationFrame(updateCount);
        });
    };

    if ('IntersectionObserver' in window && statsNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                    statsObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });

        const statsContainer = document.querySelector('.stats-container');
        if (statsContainer) { statsObserver.observe(statsContainer); }
    } else {
        animateCounters();
    }

    /* ==========================================
       8. TESTIMONIALS SLIDER CAROUSEL
       ========================================== */
    const track = document.getElementById('testimonial-track');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (track) {
        const cards = Array.from(track.children);
        let currentIndex = 0;

        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            cards.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.className = \`dot \${index === 0 ? 'active' : ''}\`;
                dot.setAttribute('data-slide', index);
                dotsContainer.appendChild(dot);
                dot.addEventListener('click', () => goToSlide(index));
            });
        }

        const goToSlide = (index) => {
            if (index < 0 || index >= cards.length) return;
            currentIndex = index;
            track.style.transform = \`translateX(-\${currentIndex * 100}%)\`;
            const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];
            dots.forEach((dot, idx) => {
                if (idx === currentIndex) { dot.classList.add('active'); }
                else { dot.classList.remove('active'); }
            });
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                let prevIdx = currentIndex - 1;
                if (prevIdx < 0) prevIdx = cards.length - 1;
                goToSlide(prevIdx);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                let nextIdx = (currentIndex + 1) % cards.length;
                goToSlide(nextIdx);
            });
        }

        let autoSlideTimer = setInterval(() => {
            let nextIdx = (currentIndex + 1) % cards.length;
            goToSlide(nextIdx);
        }, 8000);

        const sliderElement = document.querySelector('.testimonial-slider');
        if (sliderElement) {
            sliderElement.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
            sliderElement.addEventListener('mouseleave', () => {
                autoSlideTimer = setInterval(() => {
                    let nextIdx = (currentIndex + 1) % cards.length;
                    goToSlide(nextIdx);
                }, 8000);
            });
        }
    }

    /* ==========================================
       9. CONTACT FORM VALIDATION & SUCCESS SUBMISSION
       ========================================== */
    const form = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success');
    const successCloseBtn = document.getElementById('success-close-btn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            const fields = [
                { id: 'name', errorId: 'name-error', validate: (value) => value.trim().length > 0 },
                { id: 'email', errorId: 'email-error', validate: (value) => /^[^\s@]+@[^\s@]+\\.[^\s@]+$/.test(value.trim()) },
                { id: 'subject', errorId: 'subject-error', validate: (value) => value.trim().length > 0 },
                { id: 'message', errorId: 'message-error', validate: (value) => value.trim().length >= 15 }
            ];

            fields.forEach(field => {
                const element = document.getElementById(field.id);
                const errorElement = document.getElementById(field.errorId);
                const formGroup = element ? element.closest('.form-group') : null;

                if (element && errorElement && formGroup) {
                    const isValid = field.validate(element.value);
                    if (!isValid) {
                        formGroup.classList.add('invalid');
                        isFormValid = false;
                    } else {
                        formGroup.classList.remove('invalid');
                    }
                }
            });

            if (isFormValid) {
                const submitBtn = form.querySelector('.submit-btn');
                const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = \`
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        <span>Sending Message...</span>
                    \`;
                }

                setTimeout(() => {
                    if (successOverlay) { successOverlay.classList.add('active'); }
                    form.reset();
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;
                    }
                }, 1200);
            }
        });

        if (successCloseBtn && successOverlay) {
            successCloseBtn.addEventListener('click', () => { successOverlay.classList.remove('active'); });
        }

        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const formGroup = input.closest('.form-group');
                if (formGroup && formGroup.classList.contains('invalid')) {
                    formGroup.classList.remove('invalid');
                }
            });
        });
    }

    /* ==========================================
       10. SMOOTH SCROLL BEHAVIOR FOR NAV LINKS
       ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                if (mobileToggle) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
                const offsetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 70;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    /* ==========================================
       11. PARALLAX FLOATING GRAPHICS MOVEMENT
       ========================================== */
    window.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;
        const blob1 = document.querySelector('.blob-1');
        const blob2 = document.querySelector('.blob-2');
        const blob3 = document.querySelector('.blob-3');

        if (blob1) blob1.style.transform = \`translate(\${x}px, \${y}px)\`;
        if (blob2) blob2.style.transform = \`translate(\${-x}px, \${-y}px)\`;
        if (blob3) blob3.style.transform = \`translate(\${x * 0.5}px, \${-y * 0.5}px)\`;
    }, { passive: true });

});`;
