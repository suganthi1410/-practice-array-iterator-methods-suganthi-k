// -----------------------------
// Task 1: Using forEach()
// -----------------------------
let cities = ["Moab", "Bar Harbor", "Gatlinburg", "Bend", "Hot Springs"];
cities.forEach(city => console.log(city.toUpperCase()));
// Expected Output:
// MOAB
// BAR HARBOUR
// GATLINBURG
// BEND
// SYDNEY



// -----------------------------
// Task 2: Transforming with map()
// -----------------------------
let numbers = [1, 2, 3, 4, 5];

let squares = numbers.map(num => num * num);
console.log(squares);
// Expected Output:
// [1, 4, 9, 16, 25]



// -----------------------------
// Task 3: Filtering with filter()
// -----------------------------
let scores = [85, 42, 90, 75, 30, 100];

let highScores = scores.filter(score => score >= 80);
console.log(highScores);
// Expected Output:
// [85, 90, 100]



// -----------------------------
// Task 4: Finding with find() and findIndex()
// -----------------------------
let favoriteFood = ["pizza", "ramen", "panner tikka", "Biriyani", "pasta", "cheese wrap"];
let firstLongFood = favoriteFood.find(food => food.length > 4);
let firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4);

console.log(firstLongFood);
// Expected Output:
// pizza


console.log(firstLongFoodIndex);
// Expected Output:
// 0


// -----------------------------
// Task 5: Checking conditions with some() and every()
// -----------------------------
let temperatures = [78, 83, 95, 85, 69];

let anyAbove90 = temperatures.some(temp => temp > 90);
let allAbove50 = temperatures.every(temp => temp > 50);

console.log([anyAbove90, allAbove50]);
// Expected Output:
// [true, true]



// -----------------------------
// Task 6: Reducing with reduce()
// -----------------------------
let totalBudget = 150;
let prices = [25, 45, 39, 16];
let remainingBudget = prices.reduce((budget, price) => budget - price, totalBudget);
console.log(remainingBudget);
if (remainingBudget > 0) {
  console.log("Items are in budget to buy.");
} else {
  console.log("Items are NOT in budget.");
}


// Expected Output:
// 25
// Items are in budget to buy.
