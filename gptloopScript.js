// 🔁 JavaScript Loops Practice Questions (Beginner-Friendly)
// 1. Count 1 se 10 tak print karo

// 👉 For loop use karo.
// 🧠 Output: 1 2 3 4 5 6 7 8 9 10

// Answer
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Even numbers print karo 1 se 20 tak

// 👉 Sirf even numbers (2, 4, 6, ...) print hone chahiye.
// 🧠 Hint: if (i % 2 === 0)

// Answer
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 3. Odd numbers print karo 1 se 15 tak

// 👉 Sirf odd numbers (1, 3, 5, ...) print hone chahiye.

// Answer
for (i = 1; i <= 15; i++) {
  if (i % 2 === 1) {
    console.log(i);
  }
}

// 4. 1 se 10 tak numbers ka sum nikaalo

// 👉 Output me total chahiye, jaise Sum = 55
// 🧠 Hint: ek variable sum = 0 rakho aur loop me add karte jao.

// Answer
let sum = 0;
for (i = 1; i <= 10; i++) {
  sum += i;
  console.log(sum);
}

// 5. User se ek number lo (prompt se), aur uska table print karo

// 👉 Example: agar user 5 dale, toh output:

// Answer
let num = prompt("Enter the number");
for (i = 1; i <= 10; i++) {
  console.log(`${num} * ${i} = ${num * i}`);
}

// 6. 1 se 5 tak numbers ka factorial nikaalo

// 👉 Factorial of 5 = 1 × 2 × 3 × 4 × 5 = 120
// 🧠 Hint: for ya while dono chalega.

// Answer
let factorial = 1;
for (i = 1; i <= 5; i++) {
  factorial *= i;
  console.log(factorial);
}

// 7. 1 se 10 tak numbers ka cube print karo

// 👉 Output: 1, 8, 27, 64, 125, ...

// Answer
for (i = 1; i <= 10; i++) {
  console.log(i ** 3);
}

// 8. 1 se 10 tak numbers ka square print karo

// 👉 Output: 1, 4, 9, 16, 25, ...

// Answer
for (i = 1; i <= 10; i++) {
  console.log(i ** 2);
}

// 9. Array ke saare elements print karo using for loop

// 👉 Example:

// Answer
let fruits = ["apple", "banana", "mango"];
for (i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 10. Array ke numbers ka total nikaalo

// 👉 Example:

// Answer
let numbers = [2, 4, 6, 8, 10];
let total = 0;
for (i = 0; i < numbers.length; i++) {
  total = total + numbers[i];
}
console.log("Total =", total);

// 11. Reverse counting print karo 10 se 1 tak

// 👉 Output: 10 9 8 7 6 5 4 3 2 1

// Answer
for (i = 10; i >= 1; i--) {
  console.log(i);
}

// 12. Ek string lo aur uske characters ek-ek karke print karo

// 👉 Example:
// let word = "HELLO";

// Answer
let word = "HELLO";
for (i = 0; i < word.length; i++) {
  console.log(word[i]);
}

// ------------------------------------------------------------

// 🧩 1. 1 to 10 tak numbers print karo (for loop)

// Output:
// 1 2 3 4 5 6 7 8 9 10

// Answer
for (i = 1; i <= 10; i++) {
  console.log(i);
}

// 🧩 2. 10 to 1 tak reverse counting (while loop)

// Output:
// 10 9 8 7 6 5 4 3 2 1

// Answer
let d = 10;
while (d >= 1) {
  console.log(d);
  d--;
}

// 🧩 3. 1 to 20 tak even numbers print karo

// 🧠 Hint: if (i % 2 === 0)

// Output:
// 2 4 6 8 10 12 14 16 18 20

// Answer
let e = 1;
while (e <= 20) {
  if (e % 2 === 0) {
    console.log(e);
  }
  e++;
}

// 🧩 4. 1 to 15 tak odd numbers print karo

// 🧠 Hint: if (i % 2 !== 0)

// Answer
let f = 1;
while (f <= 15) {
  if (f % 2 === 1) {
    console.log(f);
  }
  f++;
}

// 🧩 5. 1 to 5 tak numbers da sum nikaalo

// 🧠 Hint: sum = sum + i;

// Output:
// Sum = 15

// Answer
sum = 0;
let g = 1;
while (g <= 5) {
  sum += g;
  g++;
  console.log(sum);
}

// 🧩 6. Table print karo (number × 1 to 10)

// 🧠 Example: Number = 5

// Answer
let h = 1;
while (h <= 10) {
  console.log(`5 * ${h} = ${5 * h}`);
  h++;
}

// 🧩 7. Factorial nikaalo (for or while loop)

// 🧠 Example:
// Number = 5 → 1×2×3×4×5 = 120

// Answer
let j = 1;
let factorial1 = 1;
while (j <= 5) {
  factorial1 *= j;
  console.log(factorial1);
  j++;
}

// 🧩 8. 1 to 10 tak square print karo

// Answer
let k = 1;
while (k <= 10) {
  console.log(k ** 2);
  k++;
}

// 🧩 9. Do...while loop se 1 to 5 print karo

// 🧠 Use do...while syntax:

// Answer
let l = 1;
do {
  console.log(l);
  l++;
} while (l <= 5);

// 🧩 10. User se ek number lo, aur us tak ke numbers ka sum print karo

// 🧠 Example:
// User enters 4
// Output: 1 + 2 + 3 + 4 = 10

// Answer
let prompt1 = prompt("Enter the number");
let m = 1;
let sum1 = 0;
while (m <= prompt1) {
  sum1 += m;
  m++;
}
console.log(sum1);
