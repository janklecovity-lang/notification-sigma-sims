
let adviceCache = [];

let notificationCount = 0;

export function addToCache(advice) {
    if (!adviceCache.includes(advice)) {
        adviceCache.push(advice);
        console.log(' Uloženo do cache. Celkem rad:', adviceCache.length);
    }
}


export function getRandomCachedAdvice() {
    if (adviceCache.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * adviceCache.length);
    return adviceCache[randomIndex];
}


export function incrementNotificationCount() {
    notificationCount++;
}


export function shouldUseCache() {
    return (notificationCount % 3 === 0) || (Math.random() < 0.3);
}


export function isCacheEmpty() {
    return adviceCache.length === 0;
}