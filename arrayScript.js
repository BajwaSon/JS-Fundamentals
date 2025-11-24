// ********** Array Methods **********

// 1. Create an array of numbers
let numbers = [1, 2, 3, 4, 5];
console.log(numbers);

// 2. Access the value of the array using index
console.log(numbers[0]);

// 3. Add a value to the end of the array
numbers.push(6);
console.log(numbers);

// 4. Remove the last value of the array
numbers.pop();
console.log(numbers);

// 5. Remove the first value of the array
numbers.shift();
console.log(numbers);

// 6. Add a value to the beginning of the array
numbers.unshift(0);
console.log(numbers);

// 7. Get the length of the array
console.log(numbers.length);

// 8. Reverse the array
numbers.reverse();
console.log(numbers);

// 9. Sort the array
numbers.sort();
console.log(numbers);

// 10. Slice the array
console.log(numbers.slice(0, 3));

// 11. Splice the array
numbers.splice(0, 3);
console.log(numbers);

// 12. Concat the array
let numbers2 = [6, 7, 8, 9, 10];
console.log(numbers.concat(numbers2));

// 13. Join the array
console.log(numbers2.join("-"));

// ********** Array Iteration **********

// 14. ForEach Array Method
let arr = [1, 2, 3, 4, 5];
arr.forEach(function(val){
    console.log(val + 5);
});

// 15. Map Array Method
let arr2 = arr.map(function(val){
    return val * 2;
});
console.log(arr2);

// 16. Filter Array Method
let arr3 = arr.filter(function(val){
    return val % 2 === 0;
});
console.log(arr3);

// 17. Reduce Array Method
let arr4 = arr.reduce(function(acc, val){
    return acc + val;
});
console.log(arr4);

// 18. Find Array Method
let arr5 = arr.find(function(val){
    return val % 2 === 0;
});
console.log(arr5);

// 19. Some Array Method
let arr6 =  arr.some(function(val){
    return val >= 3;
});
console.log(arr6);

// 20. Every Array Method
let arr7 = arr.every(function(val){
    return val <= 3;
});
console.log(arr7);

// 21. Destructuring Array Method
let [a, b, c, d, e] = arr;
console.log(a, b, c, d, e);

// 22. Spread Operator Array Method
let arr8 = [...arr, ...arr2];
console.log(arr8);