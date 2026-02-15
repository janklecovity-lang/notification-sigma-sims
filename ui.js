
const notificationContainer = document.getElementById('notification-container');

let notificationId = 0;

export function createNotificationElement(advice, isFromCache) {
    const id = notificationId++;
    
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
        <button class="close-btn" data-id="${id}">×</button>
    `;
    
    const closeBtn = notification.querySelector('.close-btn');
    closeBtn.addEventListener('click', () => closeNotification(id));
    
    return { notification, id };
}

export function displayNotification(notificationElement) {
    notificationContainer.appendChild(notificationElement);
}

export function closeNotification(id) {
    const notification = document.getElementById(`notification-${id}`);
    if (!notification) return;
    
    notification.classList.add('closing');
    
    setTimeout(() => {
        notification.remove();
    }, 300);
}

export function setAutoClose(id) {
    const autoCloseTime = Math.random() * 4000 + 3000; 
    setTimeout(() => {
        closeNotification(id);
    }, autoCloseTime);
}