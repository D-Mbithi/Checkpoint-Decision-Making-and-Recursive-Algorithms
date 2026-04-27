const readline = require("readline-sync");
// Decision Making (if-else and switch)

// 1. Leap Year Checker
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  } else {
    return false;
  }
}

// 2. Ticket Pricing
function getTicketPrice(age) {
  if (age < 12) {
    return 10;
  } else if (age >= 12 && age < 18) {
    return 15;
  } else if (age >= 18) {
    return 20;
  } else {
    return new Error("Invalid age");
  }
}

// 3. Weather Clothing Adviser
function clothingAdvice() {

  // Get user input for temperature and rain status
  const temperature = parseFloat(
    readline.question("Enter the current temperature in Celsius: "),
  );
  const isRaining = readline.keyInYN("Is it raining? (y/n): ");

  if(isRaining && temperature < 10) {
    return "Wear a raincoat and warm clothing.";
  } else if (isRaining) {
    return "Wear a raincoat.";
  } else if (temperature < 10) {
    return "Wear a warm jacket.";
  } else if (temperature >= 10 && temperature < 20) {
    return "Wear a light jacket.";
  } else {
    return "Wear casual clothing.";
  }
}

// Recursion

// 1. Fibonacci Sequence
function fibonacci(n) {
  if (n <= 0) {
    return 0;
  } else if (n === 1) {
    return 1;
  } else {
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
}

// 2. Palindrome Checker
function isPalindrome(str) {
  // Remove non-alphanumeric characters and convert to lowercase
  str = str.replace(/[^0-9a-zA-Z]/g, "").toLowerCase();
  // Compare the string with its reverse
  return str === str.split("").reverse().join("");
}

// 3. Power Function
function power(base, exponent) {
  if (exponent === 0) {
    return 1;
  } else {
    return base * power(base, exponent - 1);
  }
}

module.exports = {
  isLeapYear,
  getTicketPrice,
  clothingAdvice,
  fibonacci,
  isPalindrome,
  power,
};
