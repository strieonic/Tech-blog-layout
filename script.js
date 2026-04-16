// =============================================
// TechVerse - Interactive Features
// =============================================

// Article Data
const articlesData = [
    {
        id: 1,
        title: 'Getting Started with React 18 Features',
        excerpt: 'Explore the new features in React 18 including automatic batching, transitions, and suspense enhancements.',
        category: 'web',
        icon: '⚛️',
        author: 'John Developer',
        date: 'April 14, 2026',
        readTime: 6
    },
    {
        id: 2,
        title: 'Machine Learning Model Optimization Techniques',
        excerpt: 'Learn advanced techniques to optimize your ML models for better performance and reduced latency.',
        category: 'ai',
        icon: '🤖',
        author: 'Dr. AI Chen',
        date: 'April 13, 2026',
        readTime: 10
    },
    {
        id: 3,
        title: 'Zero Trust Security Architecture',
        excerpt: 'Understanding the principles of zero trust security and how to implement it in your organization.',
        category: 'cybersecurity',
        icon: '🔐',
        author: 'Security Expert',
        date: 'April 12, 2026',
        readTime: 8
    },
    {
        id: 4,
        title: 'Kubernetes Mastery: Advanced Deployment Strategies',
        excerpt: 'Deep dive into advanced Kubernetes deployment patterns and best practices for production environments.',
        category: 'cloud',
        icon: '☁️',
        author: 'DevOps Master',
        date: 'April 11, 2026',
        readTime: 12
    },
    {
        id: 5,
        title: 'Vue 3 Composition API: Complete Guide',
        excerpt: 'Master the Composition API in Vue 3 and learn how to write more maintainable and reusable code.',
        category: 'web',
        icon: '💚',
        author: 'Vue Enthusiast',
        date: 'April 10, 2026',
        readTime: 7
    },
    {
        id: 6,
        title: 'Natural Language Processing with Transformers',
        excerpt: 'Explore how transformer models are revolutionizing NLP and practical applications using HuggingFace.',
        category: 'ai',
        icon: '🧠',
        author: 'ML Researcher',
        date: 'April 9, 2026',
        readTime: 11
    },
    {
        id: 7,
        title: 'Common Web Vulnerabilities and Prevention',
        excerpt: 'Learn about OWASP Top 10 vulnerabilities and practical strategies to protect your web applications.',
        category: 'cybersecurity',
        icon: '⚠️',
        author: 'Security Analyst',
        date: 'April 8, 2026',
        readTime: 9
    },
    {
        id: 8,
        title: 'AWS Serverless Architecture Best Practices',
        excerpt: 'Build scalable and cost-effective applications using AWS serverless services like Lambda and API Gateway.',
        category: 'cloud',
        icon: '🚀',
        author: 'Cloud Architect',
        date: 'April 7, 2026',
        readTime: 10
    },
    {
        id: 9,
        title: 'TypeScript Generics Deep Dive',
        excerpt: 'Master TypeScript generics and learn advanced patterns for writing type-safe, reusable code.',
        category: 'web',
        icon: '📘',
        author: 'TypeScript Expert',
        date: 'April 6, 2026',
        readTime: 8
    },
    {
        id: 10,
        title: 'Deep Learning for Computer Vision',
        excerpt: 'Comprehensive guide to CNN architectures, object detection, and image classification techniques.',
        category: 'ai',
        icon: '👁️',
        author: 'Vision Scientist',
        date: 'April 5, 2026',
        readTime: 13
    },
    {
        id: 11,
        title: 'Encryption Standards in 2026',
        excerpt: 'Overview of modern encryption standards and their applications in secure communications.',
        category: 'cybersecurity',
        icon: '🔒',
        author: 'Crypto Expert',
        date: 'April 4, 2026',
        readTime: 7
    },
    {
        id: 12,
        title: 'Multi-Cloud Strategy Implementation',
        excerpt: 'Strategic approaches to managing multiple cloud providers and avoiding vendor lock-in.',
        category: 'cloud',
        icon: '🌐',
        author: 'Cloud Strategist',
        date: 'April 3, 2026',
        readTime: 9
    }
];

let currentFilter = 'all';
let currentArticles = articlesData;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderArticles(articlesData);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            updateActiveNav(this);
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

// Render Articles
function renderArticles(articles) {
    const articlesGrid = document.getElementById('articlesGrid');
    
    if (!articlesGrid) return;

    articlesGrid.innerHTML = '';

    if (articles.length === 0) {
        articlesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #a0aec0;">No articles found matching your search.</p>';
        return;
    }

    articles.forEach(article => {
        const articleCard = createArticleCard(article);
        articlesGrid.appendChild(articleCard);
    });
}

// Create Article Card
function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.innerHTML = `
        <div class="article-thumb">${article.icon}</div>
        <div class="article-info">
            <div class="article-category">${article.category}</div>
            <h3 class="article-title">${article.title}</h3>
            <p class="article-excerpt">${article.excerpt}</p>
            <div class="article-footer">
                <span class="author-name">${article.author}</span>
                <span class="read-time">
                    <i class="fas fa-clock"></i> ${article.readTime} min
                </span>
            </div>
        </div>
    `;

    card.addEventListener('click', () => {
        showArticleDetail(article);
    });

    return card;
}

// Filter Articles
function filterArticles(category) {
    currentFilter = category;
    
    // Update active button
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and render
    if (category === 'all') {
        currentArticles = articlesData;
    } else {
        currentArticles = articlesData.filter(article => article.category === category);
    }

    renderArticles(currentArticles);
}

// Search Articles
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();

    if (searchTerm === '') {
        currentArticles = currentFilter === 'all' ? articlesData : 
                         articlesData.filter(a => a.category === currentFilter);
    } else {
        currentArticles = articlesData.filter(article => {
            const matchesSearch = article.title.toLowerCase().includes(searchTerm) ||
                                article.excerpt.toLowerCase().includes(searchTerm) ||
                                article.author.toLowerCase().includes(searchTerm);
            
            if (currentFilter === 'all') {
                return matchesSearch;
            } else {
                return matchesSearch && article.category === currentFilter;
            }
        });
    }

    renderArticles(currentArticles);
    
    // Add animation
    animateArticleEnter();
}

// Animate Article Entry
function animateArticleEnter() {
    const cards = document.querySelectorAll('.article-card');
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        card.offsetHeight; // Trigger reflow
        card.style.animation = `slideInUp 0.5s ease ${index * 0.1}s forwards`;
    });
}

// Show Article Detail (Modal)
function showArticleDetail(article) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-header">
                <div class="modal-icon">${article.icon}</div>
                <span class="modal-category">${article.category}</span>
            </div>
            <h2>${article.title}</h2>
            <div class="modal-meta">
                <span><i class="fas fa-user"></i> ${article.author}</span>
                <span><i class="fas fa-calendar"></i> ${article.date}</span>
                <span><i class="fas fa-clock"></i> ${article.readTime} min read</span>
            </div>
            <p class="modal-excerpt">${article.excerpt}</p>
            <div class="modal-body">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <h3>Key Takeaways:</h3>
                <ul>
                    <li>Understanding core concepts and fundamentals</li>
                    <li>Practical implementation strategies</li>
                    <li>Best practices and optimization techniques</li>
                    <li>Real-world applications and examples</li>
                </ul>
            </div>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">Close</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add styles for modal
    addModalStyles();
    
    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Close button
    modal.querySelector('.modal-close').addEventListener('click', function() {
        modal.remove();
    });
}

// Add Modal Styles
function addModalStyles() {
    if (document.getElementById('modalStyles')) return;

    const style = document.createElement('style');
    style.id = 'modalStyles';
    style.innerHTML = `
        .modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }

        .modal-content {
            background: linear-gradient(135deg, #1a2847, #252d47);
            border: 1px solid #2d3748;
            border-radius: 10px;
            padding: 2rem;
            max-width: 700px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            box-shadow: 0 20px 60px rgba(0, 212, 255, 0.3);
            animation: slideUp 0.4s ease;
        }

        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: none;
            border: none;
            font-size: 2rem;
            color: #a0aec0;
            cursor: pointer;
            transition: color 0.3s ease;
        }

        .modal-close:hover {
            color: #00d4ff;
        }

        .modal-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }

        .modal-icon {
            font-size: 3rem;
        }

        .modal-category {
            background: linear-gradient(135deg, #00d4ff, #7c3aed);
            color: white;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
        }

        .modal-content h2 {
            font-size: 2rem;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #00d4ff, #7c3aed);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .modal-meta {
            display: flex;
            gap: 1.5rem;
            margin-bottom: 1.5rem;
            color: #a0aec0;
            font-size: 0.95rem;
            flex-wrap: wrap;
        }

        .modal-meta span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .modal-excerpt {
            color: #a0aec0;
            font-size: 1.1rem;
            line-height: 1.8;
            margin-bottom: 1.5rem;
            border-left: 3px solid #00d4ff;
            padding-left: 1rem;
        }

        .modal-body {
            color: #a0aec0;
            line-height: 1.8;
            margin-bottom: 2rem;
        }

        .modal-body p {
            margin-bottom: 1rem;
        }

        .modal-body h3 {
            color: #00d4ff;
            margin-top: 1.5rem;
            margin-bottom: 1rem;
        }

        .modal-body ul {
            list-style: none;
            margin-left: 1rem;
        }

        .modal-body ul li {
            margin-bottom: 0.5rem;
            padding-left: 1.5rem;
            position: relative;
        }

        .modal-body ul li::before {
            content: '▸';
            position: absolute;
            left: 0;
            color: #00d4ff;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (max-width: 600px) {
            .modal-content {
                width: 95%;
                padding: 1.5rem;
                max-height: 95vh;
            }

            .modal-content h2 {
                font-size: 1.5rem;
            }

            .modal-meta {
                flex-direction: column;
                gap: 0.5rem;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Newsletter Subscription
function subscribeNewsletter() {
    const emailInput = document.getElementById('emailInput');
    const email = emailInput.value.trim();

    if (!email) {
        showNotification('Please enter an email address', 'error');
        return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate subscription (in real app, this would be sent to a server)
    emailInput.value = '';
    showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
}

// Show Notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Add styles if not already present
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.innerHTML = `
            .notification {
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                padding: 1rem 1.5rem;
                border-radius: 5px;
                display: flex;
                align-items: center;
                gap: 1rem;
                z-index: 3000;
                animation: slideInRight 0.4s ease;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            }

            .notification-success {
                background: #2ed573;
                color: white;
            }

            .notification-error {
                background: #ff4757;
                color: white;
            }

            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @media (max-width: 600px) {
                .notification {
                    bottom: 1rem;
                    right: 1rem;
                    left: 1rem;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease forwards';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Update Active Navigation Link
function updateActiveNav(link) {
    const allLinks = document.querySelectorAll('.nav-link');
    allLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
}

// Scroll to top functionality
window.addEventListener('scroll', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    const sections = {
        'home': document.getElementById('home'),
        'articles': document.getElementById('articles'),
        'categories': document.getElementById('categories'),
        'about': document.getElementById('about'),
        'contact': document.getElementById('contact')
    };

    let current = '';
    for (let id in sections) {
        if (sections[id]) {
            const rect = sections[id].getBoundingClientRect();
            if (rect.top <= 150) {
                current = id;
            }
        }
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add hover effect to article cards
document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.article-card')) {
        const card = e.target.closest('.article-card');
        card.style.transform = 'translateY(-10px)';
    }
}, false);

document.addEventListener('mouseout', function(e) {
    if (e.target.closest('.article-card')) {
        const card = e.target.closest('.article-card');
        card.style.transform = 'translateY(0)';
    }
}, false);

// Initialize with animation
window.addEventListener('load', function() {
    // Animate elements on page load
    const animateElements = document.querySelectorAll('.article-card, .category-card');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animation = `slideInUp 0.6s ease ${index * 0.1}s forwards`;
    });
});

// Add CSS animation if not present
if (!document.getElementById('animationStyles')) {
    const style = document.createElement('style');
    style.id = 'animationStyles';
    style.innerHTML = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);
}
