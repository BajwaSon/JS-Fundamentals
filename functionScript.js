// 1. Write a BMI Calculator Function
function bmi(weight, height) {
  return weight / (height * height);
}

// toFixed(2) is used to round the result to 2 decimal places
console.log(bmi(75, 1.7).toFixed(2));

// 2. Create a reusable Discount Calculator Function (HOF)
function discountCalculator(discount) {
  return function (price) {
    return price - price * (discount / 100); // This is the discount formula
  };
}

let discount = discountCalculator(10);
let discount2 = discountCalculator(20);
console.log(discount2(200));

// The high order function is a function that returns a function
// The discountCalculator function returns a function that takes a price and returns the price after the discount
// The discountCalculator function is a high order function because it returns a function
// The discountCalculator function is a closure because it has access to the discount variable
// The discountCalculator function is a closure because it has access to the price variable

// Build a counter using clousure function
function counter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

let c = counter();
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());
// The clousure function is a function that has access to the outer function's scope, variables, parameters, and arguments.
