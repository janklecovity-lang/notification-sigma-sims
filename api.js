
const API_URL = 'https://api.adviceslip.com/advice';


export async function fetchAdvice() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data.slip.advice;
    } catch (error) {
        console.error('Chyba při stahování rady:', error);
        return 'Zkus to znovu později!';
    }
}