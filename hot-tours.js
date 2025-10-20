let currentTour = {};

function openBookingModal(tourElement) {
    const tourCard = tourElement.closest('.hot-tour-card');
    const tourName = tourCard.querySelector('h3').textContent;
    const tourPrice = tourCard.querySelector('.new-price').textContent;
    const tourMeta = tourCard.querySelectorAll('.tour-meta span');
    
    let duration = '📅 7 дней';
    tourMeta.forEach(meta => {
        if (meta.textContent.includes('дн') || meta.textContent.includes('дней')) {
            duration = meta.textContent.replace('', '');
        }
    });
    
    
    const price = parseInt(tourPrice.replace(/[^\d]/g, ''));
    
    currentTour = {
        name: tourName,
        price: price,
        duration: duration
    };
    
    document.getElementById('modalTourName').textContent = tourName;
    document.getElementById('modalTourPrice').textContent = tourPrice;
    document.getElementById('modalTourDuration').textContent = duration;
    
    updateBookingSummary();
    
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    
    setTimeout(() => {
        document.getElementById('bookingForm').style.display = 'block';
        document.getElementById('bookingSuccess').style.display = 'none';
        document.querySelector('.booking-form').reset();
        updateBookingSummary();
    }, 300);
}

function updateBookingSummary() {
    const persons = parseInt(document.getElementById('bookingPersons').value) || 1;
    const totalPrice = currentTour.price * persons;
    
    document.getElementById('summaryTour').textContent = currentTour.name;
    document.getElementById('summaryPersons').textContent = persons + ' чел.';
    document.getElementById('summaryPrice').textContent = currentTour.price.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('summaryDuration').textContent = currentTour.duration;
    document.getElementById('bookingTotal').textContent = totalPrice.toLocaleString('ru-RU') + ' ₽';
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.hot-tour-card .btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openBookingModal(this);
        });
    });
    
    document.querySelector('.modal-close').addEventListener('click', closeBookingModal);
    
    document.getElementById('bookingModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeBookingModal();
        }
    });
    
    document.getElementById('bookingPersons').addEventListener('change', updateBookingSummary);
    
    document.querySelector('.booking-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('bookingName').value;
        const phone = document.getElementById('bookingPhone').value;
        const email = document.getElementById('bookingEmail').value;
        
        if (!name || !phone || !email) {
            showNotification('Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }
        
        document.getElementById('bookingForm').style.display = 'none';
        document.getElementById('bookingSuccess').style.display = 'block';
        
        console.log('Hot tour booking submitted:', {
            tour: currentTour.name,
            persons: document.getElementById('bookingPersons').value,
            total: document.getElementById('bookingTotal').textContent,
            customer: { name, phone, email }
        });
    });
});

function showNotification(message, type = 'success') {
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
    } else {
        alert(message);
    }
}