const {
  isLeapYear,
  getTicketPrice,
  clothingAdvice,
  fibonacci,
  isPalindrome,
  power,
} = require("./index");

// Example usage:
console.log("Leap Year Checker:");
console.log(isLeapYear(2020)); // true
console.log(isLeapYear(2021)); // false
console.log();

console.log("Ticket Pricing:");
console.log(getTicketPrice(15)); // 15
console.log(getTicketPrice(25)); // 20
console.log();


console.log("Clothing Advice:");
console.log(clothingAdvice());
console.log(clothingAdvice());

console.log("Fibonacci Sequence:");
console.log(fibonacci(10)); // 55
console.log(fibonacci(15)); // 610
console.log();

console.log("Palindrome Checker:");
console.log(isPalindrome("A man, a plan, a canal, Panama")); // true
console.log(isPalindrome("hello")); // false
console.log();

console.log("Power Function:");
console.log(power(2, 3)); // 8
console.log(power(5, 0)); // 1
console.log();
