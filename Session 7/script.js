/**
 * JS Fetch API Demo - Advice of the Day
 * Fetches random advice from the Advice Slip API and displays it in the UI.
 */

// Cache DOM element references for the advice button and text container
const btn = document.getElementById('advice-btn');
const text = document.getElementById('advice-text');

// Attach click event listener to fetch and display advice
btn.addEventListener('click', async function() {
    
    // Show loading state for immediate user feedback
    text.innerText = "Loading...";

    // Fetch advice from the Advice Slip API
    const response = await fetch('https://api.adviceslip.com/advice');
    
    // Parse the JSON response into a JavaScript object
    const data = await response.json();
    
    // Display the fetched advice in the UI
    text.innerText = `"${data.slip.advice}"`;
    
});