
import { fetchAdvice } from './api.js';
import { addToCache, getRandomCachedAdvice, incrementNotificationCount, shouldUseCache, isCacheEmpty } from './cache.js';
import { createNotificationElement, displayNotification, setAutoClose } from './ui.js';


async function showNotification() {
    incrementNotificationCount();
    
    let advice;
    let isFromCache = false;
    
    if (shouldUseCache() && !isCacheEmpty()) {
        advice = getRandomCachedAdvice();
        isFromCache = true;
        console.log('📦 Rada z cache:', advice);
    } else {
        advice = await fetchAdvice();
        addToCache(advice);
        console.log('💡 Čerstvá rada z API:', advice);
    }
    
    const { notification, id } = createNotificationElement(advice, isFromCache);
    displayNotification(notification);
    
    setAutoClose(id);
}


function startNotificationGenerator() {
    function generateNext() {
        showNotification();
        
        const nextInterval = Math.random() * 3000 + 2000;
        setTimeout(generateNext, nextInterval);
    }
    
    generateNext();
}

startNotificationGenerator();