const API_URL = 'https://api.adviceslip.com/advice';

const notificationContainer = document.getElementById('notification-container');

let notificationId = 0;


async function fetchAdvice() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data.slip.advice;
    } catch (error) {
        console.error('Chyba při stahování rady:', error);
        return 'Zkus to znovu později!';
    }
}


function createNotificationElement(advice, id) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.id = `notification-${id}`;
    
    notification.innerHTML = `
        <div class="notification-content">
            <p>${advice}</p>
        </div>
        <button class="close-btn" onclick="closeNotification(${id})">×</button>
    `;
    
    return notification;
}


async function showNotification() {
    const advice = await fetchAdvice();
    
    const id = notificationId++;
    const notification = createNotificationElement(advice, id);
    
    notificationContainer.appendChild(notification);
    
    const autoCloseTime = Math.random() * 4000 + 3000; 
    setTimeout(() => {
        closeNotification(id);
    }, autoCloseTime);
}


function closeNotification(id) {
    const notification = document.getElementById(`notification-${id}`);
    if (!notification) return;
    
    notification.classList.add('closing');
    
    setTimeout(() => {
        notification.remove();
    }, 300);
}


function startNotificationGenerator() {
    function generateNext() {
        showNotification();
        
        const nextInterval = Math.random() * 3000 + 2000;
        setTimeout(generateNext, nextInterval);
    }
    
    generateNext();
}

window.closeNotification = closeNotification;

startNotificationGenerator();
