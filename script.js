// ===========================
// DOM ELEMENTS
// ===========================
const nameInput = document.getElementById('nameInput');
const searchPage = document.getElementById('searchPage');
const denialPage = document.getElementById('denialPage');
const letterPage = document.getElementById('letterPage');

// ===========================
// CONSTANTS
// ===========================
const CORRECT_NAME = 'noelle';

// ===========================
// EVENT LISTENERS
// ===========================

/**
 * Handle name input submission
 * When user presses Enter, check if the name is correct
 */
nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleNameSubmission();
    }
});

/**
 * Handle clicks on denial page
 * Allow user to go back to search page
 */
denialPage.addEventListener('click', function() {
    returnToSearchPage();
});

// ===========================
// FUNCTIONS
// ===========================

/**
 * Process the name submission
 * Shows appropriate page based on input
 */
function handleNameSubmission() {
    const name = nameInput.value.trim().toLowerCase();
    
    if (name === '') {
        // Do nothing if input is empty
        return;
    }
    
    if (name === CORRECT_NAME) {
        showLetterPage();
    } else {
        showDenialPage();
    }
}

/**
 * Display the letter page with the romantic message
 */
function showLetterPage() {
    searchPage.style.display = 'none';
    denialPage.style.display = 'none';
    letterPage.style.display = 'flex';
}

/**
 * Display the denial page
 */
function showDenialPage() {
    searchPage.style.display = 'none';
    letterPage.style.display = 'none';
    denialPage.style.display = 'flex';
}

/**
 * Return to the search page and reset input
 */
function returnToSearchPage() {
    denialPage.style.display = 'none';
    letterPage.style.display = 'none';
    searchPage.style.display = 'flex';
    nameInput.value = '';
    nameInput.focus();
}

// ===========================
// INITIALIZATION
// ===========================

/**
 * Initialize the application
 * Set focus on input field when page loads
 */
function init() {
    nameInput.focus();
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
