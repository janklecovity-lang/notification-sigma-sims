const API_URL = 'https://api.adviceslip.com/advice';

const notificationContainer = document.getElementById('notification-container');

let notificationId = 0;

let adviceCache = [];

let notificationCount = 0;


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

function getRandomCachedAdvice() {
    if (adviceCache.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * adviceCache.length);
    return adviceCache[randomIndex];
}


function createNotificationElement(advice, id, isFromCache) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.id = `notification-${id}`;
    
    if (isFromCache) {
        notification.classList.add('from-cache');
    }
    
    const badge = isFromCache ? '<span class="badge">Z archivu</span>' : '<span class="badge fresh">Čerstvé</span>';
    
    notification.innerHTML = `
        <div class="notification-content">
            ${badge}
            <p>${advice}</p>
        </div>
        <button class="close-btn" onclick="closeNotification(${id})">×</button>
    `;
    
    return notification;
}


async function showNotification() {
    notificationCount++;
    
    let advice;
    let isFromCache = false;
    
    const shouldUseCache = (notificationCount % 3 === 0) || (Math.random() < 0.3);
    
    if (shouldUseCache && adviceCache.length > 0) {
        advice = getRandomCachedAdvice();
        isFromCache = true;
        console.log(' Rada z cache:', advice);
    } else {
        advice = await fetchAdvice();
        
        if (!adviceCache.includes(advice)) {
            adviceCache.push(advice);
            console.log(' Uloženo do cache. Celkem rad:', adviceCache.length);
        }
        
        console.log(' Čerstvá rada z API:', advice);
    }
    
    const id = notificationId++;
    const notification = createNotificationElement(advice, id, isFromCache); // UPRAVENO: Přidán parametr isFromCache
    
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
