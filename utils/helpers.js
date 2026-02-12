// @ts-check

/**
 * Generates a random string of characters.
 * Useful for creating unique usernames, emails, or order notes.
 * @param {number} length - Length of the string
 * @returns {string} - Random string
 */
function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

/**
 * Generates a random email address.
 * @returns {string} - e.g., "test_x8s7f@example.com"
 */
function generateRandomEmail() {
    const prefix = generateRandomString(8);
    return `test_${prefix}@example.com`;
}

/**
 * Returns a date string for the future (e.g., for flight booking tests).
 * @param {number} daysToAdd - Number of days from today
 * @returns {string} - Formatted date "YYYY-MM-DD"
 */
function getFutureDate(daysToAdd) {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    return date.toISOString().split('T')[0];
}

/**
 * Extracts a numeric value from a price string.
 * @param {string} priceString - e.g., "$29.99"
 * @returns {number} - e.g., 29.99
 */
function parsePrice(priceString) {
    if (!priceString) throw new Error('Price string is empty');
    return parseFloat(priceString.replace(/[^0-9.]/g, ''));
}

module.exports = { 
    generateRandomString, 
    generateRandomEmail, 
    getFutureDate,
    parsePrice 
};