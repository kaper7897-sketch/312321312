
document.addEventListener('DOMContentLoaded', function() {

    const heroSwiper = new Swiper('.hero-slider', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 1000,
        loop: true
    });


    initializeDestinations();
    initializeTours();
    setupEventListeners();
});


const destinationsData = [
    {
        id: 1,
        name: "Мальдивы",
        category: "exotic",
        price: "от 150 000 ₽",
        image: "https://0d314c86-f76b-45cc-874e-45816116a667.selcdn.net/a05125ec-12b3-4183-88df-7d476a58ec92.jpg",
        description: "Райские острова с кристально чистой водой"
    },
    {
        id: 2,
        name: "Норвегия",
        category: "adventure",
        price: "от 120 000 ₽",
        image: "https://resize.tripster.ru/uLY021hfwJkRJxt3e4SFRs6nJvg=/fit-in/1220x600/filters:no_upscale()/https://cdn.tripster.ru/photos/43614d3c-7cf2-4ab0-b38d-0c12a5c3ea70.jpg",
        description: "Фьорды и северное сияние"
    },
    {
        id: 3,
        name: "Италия",
        category: "culture",
        price: "от 85 000 ₽",
        image: "https://gotonature.ru/uploads/posts/2021-10/1635283324_italija.jpg",
        description: "Искусство, история и гастрономия"
    },
    {
        id: 4,
        name: "Бали",
        category: "relax",
        price: "от 95 000 ₽",
        image: "https://www.life-in-travels.ru/wp-content/uploads/2015/08/25255BUNSET25255D-17.jpg",
        description: "Духовное пробуждение и тропический рай"
    },
    {
        id: 5,
        name: "Япония",
        category: "culture",
        price: "от 140 000 ₽",
        image: "https://fs.tonkosti.ru/sized/f700x700/d4/uk/d4ukrn1mi6g4oggo0o4gso4s0.jpg",
        description: "Традиции и современность"
    },
    {
        id: 6,
        name: "Новая Зеландия",
        category: "adventure",
        price: "от 180 000 ₽",
        image: "https://kiwieducation.ru/nz/wp-content/uploads/sites/2/2021/07/robert-pearce-uwhn0ju_yqq-unsplash-768x509.jpeg",
        description: "Экстрим и невероятная природа"
    }
];

const toursData = [
    {
        id: 1,
        name: "Романтическая Италия",
        duration: "10 дней",
        price: "125 000 ₽",
        image: "https://www.svoiludi.ru/images/tb/2024/romantic-tours-15724689144565_w687h357.jpg",
        description: "Тур по самым романтичным городам Италии"
    },
    {
        id: 2,
        name: "Приключения в Исландии",
        duration: "8 дней",
        price: "145 000 ₽",
        image: "https://wildrussia.travel/sites/default/files/images/tours/text_picture/iceland/iceland_01_trekking.jpg",
        description: "Ледники, гейзеры и северное сияние"
    },
    {
        id: 3,
        name: "Гастрономический тур по Франции",
        duration: "7 дней",
        price: "135 000 ₽",
        image: "https://www.svoiludi.ru/images/tb/5593/shampanskoe-15549074965415_w990h1000.jpg",
        description: "Знакомство с французской кухней и винами"
    }
];

function initializeDestinations() {
    const grid = document.querySelector('.destinations-grid');
    grid.innerHTML = destinationsData.map(destination => `
        <div class="destination-card" data-category="${destination.category}">
            <div class="destination-image" style="background-image: url('${destination.image}')"></div>
            <div class="destination-content">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <div class="destination-price">${destination.price}</div>
                <button class="btn-primary" onclick="openTourWizard()">Подробнее</button>
            </div>
        </div>
    `).join('');
}

function initializeTours() {
    const grid = document.querySelector('.tours-grid');
    grid.innerHTML = toursData.map(tour => `
        <div class="tour-card">
            <div class="tour-image" style="background-image: url('${tour.image}')"></div>
            <div class="tour-content">
                <h3>${tour.name}</h3>
                <p>${tour.description}</p>
                <div class="tour-meta">
                    <span>${tour.duration}</span>
                    <div class="tour-price">${tour.price}</div>
                </div>
                <button class="btn-primary" onclick="openTourWizard()">Забронировать</button>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            filterDestinations(category);
        });
    });

    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                navMenu.classList.remove('active');
            }
        });
    });

const budgetSlider = document.getElementById('budget');
const budgetDisplay = document.getElementById('budgetDisplay');

if (budgetSlider && budgetDisplay) {
    budgetDisplay.textContent = parseInt(budgetSlider.value).toLocaleString('ru-RU');
    
    budgetSlider.addEventListener('input', function() {
        const value = parseInt(this.value).toLocaleString('ru-RU');
        budgetDisplay.textContent = value;
    });
}

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
            this.reset();
        });
    }

    const wizardForm = document.getElementById('wizardForm');
    if (wizardForm) {
        wizardForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Ваша заявка на подбор тура отправлена! Мы свяжемся с вами в течение 2 часов.');
            closeTourWizard();
        });
    }

    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

function filterDestinations(category) {
    const cards = document.querySelectorAll('.destination-card');
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

let currentStep = 1;

function openTourWizard() {
    document.getElementById('tourWizard').style.display = 'block';
    currentStep = 1;
    updateWizardSteps();
}

function closeTourWizard() {
    document.getElementById('tourWizard').style.display = 'none';
    resetWizard();
}

function nextStep() {
    if (validateStep(currentStep)) {
        currentStep++;
        updateWizardSteps();
    }
}

function prevStep() {
    currentStep--;
    updateWizardSteps();
}

function validateStep(step) {
    switch(step) {
        case 1:
            return document.querySelector('input[name="destination"]:checked');
        case 2:
            return document.getElementById('startDate').value && 
                   document.getElementById('duration').value;
        case 3:
            return document.querySelector('input[name="interests"]:checked');
        case 4:
            return document.getElementById('wizardName').value &&
                   document.getElementById('wizardEmail').value &&
                   document.getElementById('wizardPhone').value;
        default:
            return true;
    }
}

function updateWizardSteps() {
    document.querySelectorAll('.wizard-step').forEach(step => {
        step.classList.remove('active');
    });
    

    document.querySelector(`.wizard-step[data-step="${currentStep}"]`).classList.add('active');
    

    const progress = (currentStep / 4) * 100;
    document.querySelector('.progress-fill').style.width = `${progress}%`;
    

    document.querySelectorAll('.progress-step').forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    const prevBtn = document.querySelector('.wizard-navigation .btn-secondary');
    const nextBtn = document.querySelector('.wizard-navigation .btn-primary');
    const submitBtn = document.querySelector('.wizard-navigation button[type="submit"]');
    
    prevBtn.style.display = currentStep > 1 ? 'inline-block' : 'none';
    nextBtn.style.display = currentStep < 4 ? 'inline-block' : 'none';
    submitBtn.style.display = currentStep === 4 ? 'inline-block' : 'none';
}

function resetWizard() {
    document.getElementById('wizardForm').reset();
    currentStep = 1;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    let notificationContainer = document.getElementById('notification-container');
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.id = 'notification-container';
        notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 400px;
        `;
        document.body.appendChild(notificationContainer);
    }
    
    const backgroundColor = type === 'error' ? '#ff4757' : 
                           type === 'warning' ? '#ff4757' : '#ff4757';
    
    notification.style.cssText = `
        background: ${backgroundColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
        font-family: var(--font-body);
        font-size: 0.95rem;
        transform: translateX(100%);
        opacity: 0;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove(); updateNotificationPositions();" style="
                background: none;
                border: none;
                color: white;
                font-size: 1.3rem;
                cursor: pointer;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            ">&times;</button>
        </div>
    `;
    
    notificationContainer.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);
    
    updateNotificationPositions();
    
    const autoRemoveTimeout = setTimeout(() => {
        if (notification.parentElement) {
            removeNotification(notification);
        }
    }, 5000);
    
    notification.dataset.timeoutId = autoRemoveTimeout;
    
    notification.addEventListener('mouseenter', () => {
        clearTimeout(autoRemoveTimeout);
    });
    
    notification.addEventListener('mouseleave', () => {
        const newTimeoutId = setTimeout(() => {
            if (notification.parentElement) {
                removeNotification(notification);
            }
        }, 3000);
        notification.dataset.timeoutId = newTimeoutId;
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    notification.style.opacity = '0';
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
            updateNotificationPositions();
        }
    }, 300);
}

function updateNotificationPositions() {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    const notifications = Array.from(container.children);
    
    notifications.forEach((notification, index) => {
        notification.style.transition = `transform 0.3s ease ${index * 0.05}s, opacity 0.3s ease ${index * 0.05}s`;
    });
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
            transition: transform 0.3s ease, opacity 0.3s ease;
        }
        
        #notification-container {
            pointer-events: none;
        }
        
        #notification-container .notification {
            pointer-events: auto;
        }
    `;
    document.head.appendChild(notificationStyles);
}
function setupLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}