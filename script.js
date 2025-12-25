let quotes = [];

// Load quotes when the page loads
fetch('quotes.json')
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
                quotes = data;
        if (quotes.length > 0) {
            const index = getRandomIndex();
            showQuote(index);
        } else {
            logToPage('No quotes found in the loaded data');
        }
    })
    .catch(error => {
        const errorMsg = `Error loading quotes: ${error.message}`;
        console.error(errorMsg, error);
        logToPage(errorMsg);
        
        // Fallback quotes in case of error
        quotes = [
            {
                text: "The best way to predict the future is to implement it.",
                author: "Alan Kay"
            },
            {
                text: "The only way to learn a new programming language is by writing programs in it.",
                author: "Dennis Ritchie"
            }
        ];
        if (quotes.length > 0) {
            logToPage('Using fallback quotes');
            showQuote(getRandomIndex());
        }
    });

function getRandomIndex() {
    return Math.floor(Math.random() * quotes.length);
}

function showQuote(index) {
    if (!quotes[index]) return;
    
    const quoteElement = document.getElementById('quote');
    const authorElement = document.getElementById('author');

    if (quoteElement && authorElement) {
        // Fade out
        quoteElement.style.opacity = 0;
        authorElement.style.opacity = 0;

        // After fade out, change text and fade in
        setTimeout(() => {
            quoteElement.textContent = quotes[index].text || '';
            authorElement.textContent = quotes[index].author || 'Unknown';
            
            quoteElement.style.opacity = 1;
            authorElement.style.opacity = 1;
        }, 1000); // Half second for fade out
    }
}

// Change quote every 5 seconds
setInterval(() => {
    if (quotes.length > 0) {
        showQuote(getRandomIndex());
    }
}, 9000);
