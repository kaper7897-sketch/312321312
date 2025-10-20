document.addEventListener('DOMContentLoaded', function() {
    initializeBlog();
});

const blogPosts = [
    {
        id: 1,
        title: "10 скрытых жемчужин Юго-Восточной Азии",
        excerpt: "Открываем места, которых нет в туристических путеводителях. Уединенные пляжи, древние храмы и местная кухня, которая изменит ваше представление о гастрономии.",
        category: "Гайды",
        author: "Мария Иванова",
        date: "15.12.2024",
        readTime: "8 мин",
        image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&w=400",
        tags: ["азия", "пляжи", "храмы", "гастрономия", "скрытые места"]
    },
    {
        id: 2,
        title: "Как путешествовать по Европе с бюджетом 50 000 рублей",
        excerpt: "Проверенные лайфхаки для экономии на перелетах, жилье и питании без потери качества отдыха. Советы от опытных путешественников.",
        category: "Советы",
        author: "Алексей Петров",
        date: "10.12.2024",
        readTime: "6 мин",
        image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&w=400",
        tags: ["европа", "бюджет", "экономия", "лайфхаки", "перелеты"]
    },
    {
        id: 3,
        title: "Гастрономическое путешествие по Японии: не только суши",
        excerpt: "Открываем настоящую японскую кухню - от уличной еды в Осаке до изысканных ресторанов Токио. Что попробовать кроме суши и роллов.",
        category: "Гастрономия",
        author: "Анна Смирнова",
        date: "05.12.2024",
        readTime: "10 мин",
        image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&w=400",
        tags: ["япония", "еда", "гастрономия", "рестораны", "кухня"]
    },
    {
        id: 4,
        title: "В погоне за северным сиянием: неделя в Исландии",
        excerpt: "Личный опыт охоты за авророй бореалис и незабываемые приключения в стране льдов и огня. Как поймать северное сияние и что посмотреть.",
        category: "Истории",
        author: "Дмитрий Козлов",
        date: "28.11.2024",
        readTime: "12 мин",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=400",
        tags: ["исландия", "северное сияние", "приключения", "природа", "фото"]
    },
    {
        id: 5,
        title: "Как делать профессиональные travel-фото на смартфон",
        excerpt: "Простые техники и ракурсы для создания потрясающих фотографий в путешествиях без дорогой техники. Советы от профессионального фотографа.",
        category: "Советы",
        author: "Ольга Новикова",
        date: "20.11.2024",
        readTime: "5 мин",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&w=400",
        tags: ["фото", "смартфон", "советы", "путешествия", "ракурсы"]
    },
    {
        id: 6,
        title: "Лучшие направления для семейного отдыха с детьми",
        excerpt: "Подборка стран и курортов, где будет комфортно и интересно путешественникам всех возрастов. Отели, развлечения и безопасность.",
        category: "Гайды",
        author: "Ирина Волкова",
        date: "15.11.2024",
        readTime: "7 мин",
        image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&w=400",
        tags: ["семья", "дети", "отдых", "курорты", "отели"]
    }
];

function initializeBlog() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMorePosts);
    }

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            subscribeNewsletter();
        });
    }

    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.querySelector('h3').textContent;
            filterByCategory(category);
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.post-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput.value.trim().toLowerCase();
    
    if (query) {
        const results = searchPosts(query);
        displaySearchResults(results, query);
    } else {
        showNotification('Введите поисковый запрос');
        showAllPosts();
    }
}

function searchPosts(query) {
    return blogPosts.filter(post => {
        const searchText = `
            ${post.title.toLowerCase()}
            ${post.excerpt.toLowerCase()}
            ${post.category.toLowerCase()}
            ${post.author.toLowerCase()}
            ${post.tags.join(' ')}
        `;
        
        return searchText.includes(query) || 
               post.tags.some(tag => tag.includes(query));
    });
}

function displaySearchResults(results, query) {
    const postsGrid = document.querySelector('.posts-grid');
    const sectionTitle = document.querySelector('.blog-posts .section-title');
    
    if (results.length > 0) {
        postsGrid.innerHTML = results.map(post => `
            <article class="post-card" data-post-id="${post.id}">
                <div class="post-image">
                    <img src="${post.image}" alt="${post.title}">
                    <span class="post-category">${post.category}</span>
                </div>
                <div class="post-content">
                    <h3 class="post-title">${highlightText(post.title, query)}</h3>
                    <p class="post-excerpt">${highlightText(post.excerpt, query)}</p>
                    <div class="post-meta">
                        <span class="author">${post.author}</span>
                        <span class="date">${post.date}</span>
                        <span class="read-time">${post.readTime}</span>
                    </div>
                    <a href="#" class="read-more">Читать далее →</a>
                </div>
            </article>
        `).join('');
        
        sectionTitle.textContent = `Найдено статей: ${results.length} по запросу "${query}"`;
        showNotification(`Найдено ${results.length} статей по запросу "${query}"`);
        
    } else {
        postsGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить поисковый запрос или посмотрите другие категории</p>
                <button class="btn-primary" onclick="showAllPosts()">Показать все статьи</button>
            </div>
        `;
        sectionTitle.textContent = `Результаты поиска: "${query}"`;
        showNotification(`По запросу "${query}" ничего не найдено`);
    }
    
    setTimeout(() => {
        document.querySelectorAll('.post-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        });
    }, 50);
}

function highlightText(text, query) {
    if (!query) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark class="search-highlight">$1</mark>');
}

function showAllPosts() {
    const postsGrid = document.querySelector('.posts-grid');
    const sectionTitle = document.querySelector('.blog-posts .section-title');
    
    sectionTitle.textContent = 'Последние статьи';
    
    postsGrid.innerHTML = blogPosts.map(post => `
        <article class="post-card" data-post-id="${post.id}">
            <div class="post-image">
                <img src="${post.image}" alt="${post.title}">
                <span class="post-category">${post.category}</span>
            </div>
            <div class="post-content">
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <span class="author">${post.author}</span>
                    <span class="date">${post.date}</span>
                    <span class="read-time">${post.readTime}</span>
                </div>
                <a href="#" class="read-more">Читать далее →</a>
            </div>
        </article>
    `).join('');
    
    const searchInput = document.querySelector('.search-input');
    searchInput.value = '';
}

function filterByCategory(category) {
    const filteredPosts = blogPosts.filter(post => 
        post.category.toLowerCase() === category.toLowerCase()
    );
    
    if (filteredPosts.length > 0) {
        displaySearchResults(filteredPosts, category);
        showNotification(`Показаны статьи из категории: ${category}`);
    } else {
        showNotification(`В категории "${category}" пока нет статей`);
    }
}

function loadMorePosts() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    showNotification('Функция "Загрузить еще" в разработке. В реальном приложении здесь подгружались бы дополнительные статьи с сервера.');
        loadMoreBtn.textContent = 'Загрузка...';
    loadMoreBtn.disabled = true;
    
    setTimeout(() => {
        loadMoreBtn.textContent = 'Загрузить еще';
        loadMoreBtn.disabled = false;
    }, 1500);
}


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

if (!document.querySelector('#notification-styles')) {
    const notificationStyles = document.createElement('style');
    notificationStyles.id = 'notification-styles';
    notificationStyles.textContent = `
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
        
        .notification {
            animation: slideInRight 0.3s ease !important;
        }
    `;
    document.head.appendChild(notificationStyles);
}