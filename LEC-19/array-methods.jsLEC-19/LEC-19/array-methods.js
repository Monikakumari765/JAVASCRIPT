
// JavaScript Array Methods
// map(), filter(), and reduce()

const numbers = [10, 20, 30, 40, 50];

// 1. map() - Doubles every number
const doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

// 2. filter() - Selects numbers greater than 25
const filtered = numbers.filter(num => num > 25);
console.log("Filtered:", filtered);

// 3. reduce() - Calculates the total sum
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log("Total:", total);
