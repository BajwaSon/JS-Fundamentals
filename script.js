// ********** Class Tests Operators **********

// 1. First Class Test with && Operator
let x = 10;
let y = 20;
if (x > 5 && y < 25) {
  console.log("x is greater than 5 and y is less than 25");
} else {
  console.log("x is less than 5 or y is greater than 25");
}
// Here both condition are true so it will print the first condition.

// 2. Second Class Test with || Operator
let isAdmin = true;
let isLoggedIn = false;
if (isAdmin || isLoggedIn) {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}
// Here one condition is true so it will print the first condition.

// 3. Third Class Test with ! Operator
let temp = 35;
if (!(temp < 30)) {
  console.log("It is hot outside");
} else {
  console.log("It is not hot outside");
}
// Here the condition is false so it will print the else condition.

// 4. Fourth Class Test with Truthy and Falsy
let a = 0;
if (a) {
  console.log("Truthy");
} else {
  console.log("Falsy");
}
// Here the condition is false so it will print the else condition.

// 5.Fifth Class Test with Ternary Operator
let score = 75;
let grade = score >= 90 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "Fail";
console.log(grade);
// Here i have used the ternary operator to check the grade of the student.

let points = 30;
let status = points > 100 ? "Gold" : points > 50 ? "Silver" : "Bronze";
console.log(status);
// Here i have used the ternary operator to check the status of the points.

let loggedIn = true;
let hasToken = false;
let access = loggedIn && hasToken ? "Access Granted" : "Access Denied";
console.log(access);
// Here i have used the ternary operator to check the access of the user.

// 6. Sixth Class Test with Increment and Decrement Operator
let countA = 5;
countA++;
console.log(countA);
// Here counting is 6. Because we have used the count++ operator.

let countB = 7;
++countB;
console.log(countB);
// Here counting is 8. Because we have used the ++countB operator.

let a1 = 10;
let b1 = a1++;
console.log(a1, b1);
// Here a1 is 11 and b1 is 10. Because we have used the a1++ operator.

let a2 = 10;
let b2 = ++a2;
console.log(a2, b2);
// Here a2 is 11 and b2 is 11. Because we have used the ++a2 operator.

let a3 = 10;
console.log(a3--, a3);
// Here a3 is 10. Because we have used the a3-- operator and a3 is 9 without using the a3-- operator.

let n = 5;
let result = n++ + ++n;
console.log(result);
// Here result is 12. Because both side we have used the ++ operator.

let likes = 100;
function likePost() {
  return ++likes;
}
console.log(likePost(), likes);
// Here likes is 101. Because we have used the ++likes operator, so first the function will be called and then likes will be incremented.

let count = 5;
if (count-- === 5) {
  console.log("Matched");
} else {
  console.log("Not Matched");
}
// Here the condition is Matched. Because we have used the count-- operator, so first the condition will be checked and then count will be decremented.

// ********** Class Tests Control Flows **********

// 1. First Class Test with If Else Statement
function checkGrade(marks) {
  if (marks >= 90 && marks <= 100) {
    return "A";
  } else if (marks >= 75 && marks < 90) {
    return "B";
  } else if (marks >= 60 && marks < 75) {
    return "C";
  } else if (marks >= 40 && marks < 60) {
    return "D";
  } else if (marks >= 33 && marks < 40) {
    return "E";
  } else if (marks >= 0 && marks < 32) {
    return "Fail";
  } else {
    return "Invalid Marks ❌";
  }
}
console.log(checkGrade(87));
// Here we have used the if else statement to check the grade of the student. Our result is B as per the marks with second condition.

// 2. Second Class Test with Early Return Pattern
function checkPosition(grades) {
  if (grades >= 90 && grades <= 100) return "A";
  if (grades >= 75 && grades < 90) return "B";
  if (grades >= 60 && grades < 75) return "C";
  if (grades >= 40 && grades < 60) return "D";
  if (grades >= 33 && grades < 40) return "E";
  if (grades >= 0 && grades < 32) return "Fail";
  return "Invalid Grades ❌";
}
console.log(checkPosition(67));
// Here we have used the early return pattern to check the grade of the student. Our result is C as per the grades with third condition.

function rpsGame(player1, player2) {
  if (player1 === player2) return "Draw 🤝";

  if (player1 === "rock" && player2 === "scissors") return "Player 1 Win 🎉";
  if (player1 === "paper" && player2 === "rock") return "Player 1 Win 🎉";
  if (player1 === "scissors" && player2 === "paper") return "Player 1 Win 🎉";

  return "Player 2 Win 🎉";
}
console.log(rpsGame("rock", "scissors"));
// Here we have used the early return pattern to check the game of the player. Our result is Player 1 Win as per the player1 and player2.

// ********** Class Tests Loops **********

// 1. First Class Test with For Loop
for (let i = 1; i <= 100; i++) {
  console.log(i);
}
// Here we have used the for loop to print the numbers 1 to 100.

// 2. Second Class Test with While Loop
let j = 1;
while (j <= 30) {
  console.log(j);
  j++;
}
// Here we have used the while loop to print the numbers 1 to 30.

// 3. Third Class Test with Do While Loop
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 30);
// Here we have used the do while loop to print the numbers 1 to 30.

// 4. Forth Class Test with Loop Break and Continue
for (let l = 1; l <= 200; l++) {
  console.log(l);
  if (l === 11) {
    break;
  }
}
// Here we have used the break statement to break the loop when the value of l is 11.

for (let m = 1; m <= 20; m++) {
  if (m === 11) {
    continue;
  }
  console.log(m);
}
// Here we have used the continue statement to skip the value of m when the value of m is 11.

// ********** Loops Practice **********

// ✅ Print the numbers from 1 to 10 with the help of for & while loop.
for (let n = 1; n <= 10; n++) {
  console.log(n);
}

let nN = 1;
while (nN <= 10) {
  console.log(nN);
  nN++;
}

// ✅ Print the numbers from 10 to 1 with the help of for & while loop.
for (let n0 = 10; n0 >= 1; n0--) {
  console.log(n0);
}

let n1 = 10;
while (n1 >= 1) {
  console.log(n1);
  n1--;
}

// ✅ Print the even numbers from 1 to 20 using for loop
for (let i1 = 1; i1 <= 20; i1++) {
  if (i1 % 2 === 0) {
    console.log(i1);
  }
}

let i2 = 1;
while (i2 <= 20) {
  if (i2 % 2 === 0) {
    console.log(i2);
  }
  i2++;
}

// ✅ Print the odd numbers from 1 to 15 using while loop
for (let i3 = 1; i3 <= 15; i3++) {
  if (i3 % 2 === 1) {
    console.log(i3);
  }
}

let i4 = 1;
while (i4 <= 15) {
  if (i4 % 2 === 1) {
    console.log(i4);
  }
  i4++;
}

// ✅ Print the multiplications table of 5 from 1 to 10 using for loop
for (let i5 = 1; i5 <= 10; i5++) {
  console.log(`5 * ${i5} = ${5 * i5}`);
}

let i6 = 1;
while (i6 <= 10) {
  console.log(`5 * ${i6} = ${5 * i6}`);
  i6++;
}

// ✅ Find the sum of the numbers from 1 to 100 using for loop
let sum = 0;
for (let i7 = 1; i7 <= 100; i7++) {
  sum += i7;
}
console.log(sum);

let sum1 = 0;
let i8 = 1;
while (i8 <= 150) {
  sum1 += i8;
  i8++;
}
console.log(sum1);

// ✅ Print the numbers between 1 to 50 which are divisible by 3 and 5 using for loop
for (let i9 = 1; i9 <= 50; i9++) {
  if (i9 % 3 === 0) {
    console.log(i9);
  }
}

let i10 = 1;
while (i10 <= 60) {
  if (i10 % 6 === 0) {
    console.log(i10);
  }
  i10++;
}

// ✅ Ask the number from the user and print whether each number from 1 to that number is even or odd using for loop
let val = prompt("Enter the number");
for (let i11 = 1; i11 <= val; i11++) {
  if (i11 % 2 === 0) {
    console.log(`${i11} is even`);
  } else {
    console.log(`${i11} is odd`);
  }
}

// let val1 = prompt("Enter the number");
// let i12 = 1;
// while (i12 <= val1) {
//   if (i12 % 2 === 0) {
//     console.log(`${i12} is even`);
//   } else {
//     console.log(`${i12} is odd`);
//   }
//   i12++;
// }

// ✅ Count how many number from 1 to 100 are divisible by 3 and 5 using for loop
for (let i12 = 1; i12 <= 100; i12++) {
  if (i12 % 3 === 0 && i12 % 5 === 0) {
    console.log(i12);
  }
}

let i13 = 1;
while (i13 <= 100) {
  if (i13 % 3 === 0 && i13 % 5 === 0) {
    console.log(i13);
  }
  i13++;
}

// ********** Loops Breaks & Continues Practice **********
// ✅ Stop at first multiple of 7
// Write a loop from 1 to 100 that:
//  --> Prints each number
//  --> Stops completely when it finds the first number devisable by 7
for (let d = 1; d <= 100; d++) {
  console.log(d);
  if (d % 7 === 0) {
    break;
  }
}

let d1 = 1;
while (d1 <= 100) {
  console.log(d1);
  if (d1 % 7 === 0) {
    break;
  }
  d1++;
}

// ✅ Skip multiples of 3
// Write a loop from 1 to 20 that:
// --> Skips number divisible by 3
// --> Prints the rest of the numbers
// Use Continue method
for (let e = 1; e <= 20; e++) {
  if (e % 3 === 0) {
    continue;
  }
  console.log(e);
}

let e1 = 1;
while (e1 <= 20) {
  if (e1 % 3 === 0) {
    e1++;
    continue;
  }
  console.log(e1);
  e1++;
}

// ✅ Print first 5 odd number
// Write a loop from 1 to 100 that:
// --> Prints only 5 odd numbers
// --> Then stops the loop
// Use both if, continue and a counter + break
let count1 = 0;
for (let e2 = 1; e2 <= 100; e2++) {
  if (e2 % 2 === 1) {
    console.log(e2);
    count1++;
  }
  if (count1 === 5) {
    break;
  }
}

let count2 = 0;
let e3 = 1;
while (count2 <= 100) {
  if (e3 % 2 === 1) {
    console.log(e3);
    count2++;
  }
  if (count2 === 5) {
    break;
  }
  e3++;
}

// ********** Array Practice **********

// ✅ Create an array with fruits name and print the second fruit of the array.
let fruits = ["apple", "banana", "mango", "orange", "pineapple"];
console.log(fruits[1]);

// ✅ Create an array with fruits name and add a new fruit in the beginning and one in the end of the array.
fruits.unshift("watermelon");
fruits.push("strawberry");
console.log(fruits);

// ********** Advanced Javascript **********

// Constructor Function
function CreateUser(name, age, email, password) {
  this.name = name;
  this.age = age;
  this.email = email;
  this.password = password;
  this.login = function () {
    console.log(
      `${this.name} is logged in with ${this.email} and ${this.password}`
    );
  };
}
// Here we created the CreateUser function and then we created the new object using the function. In constructor function, this keyword is used to refer to the current object.

let user1 = new CreateUser("John", 20, "john@example.com", "password1");
let user2 = new CreateUser("Jane", 21, "jane@example.com", "password2");
console.log(user1);
console.log(user2);
// Here we used the new keyword to create the new object using the function. In new keyword, this keyword is used to refer to the current object.

function CreatePencil(name, color, length, width, company) {
  this.name = name;
  this.color = color;
  this.length = length;
  this.width = width;
  this.company = company;
  // this.write = function(text) {
  //   let h1 = document.createElement("h1");
  //   h1.textContent = text;
  //   h1.style.color = color;
  //   document.body.appendChild(h1);
  // }
}

CreatePencil.prototype.write = function (text) {
  let h1 = document.createElement("h1");
  h1.textContent = text;
  h1.style.color = this.color;
  document.body.appendChild(h1);
};
// Here we added the write method to the prototype of the CreatePencil function. With this prototype, we can access the write method on all the instances of the CreatePencil function.

let pencil1 = new CreatePencil("Natraj", "red", 10, 1, "Natraj PVT LTD");
let pencil2 = new CreatePencil("Apsara", "blue", 15, 2, "Apsara PVT LTD");
console.log(pencil1);
console.log(pencil2);

// Class Constructor
class CreateUserClass {
  constructor(name, age, email, password) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.password = password;
  }
  login() {
    console.log(
      `${this.name} is logged in with ${this.email} and ${this.password}`
    );
  }
}

let user3 = new CreateUserClass("Maria", 23, "maria@example.com", "maria123");
let user4 = new CreateUserClass("Alin", 25, "alin@example.com", "alina123");
console.log(user3);
console.log(user4);

class CreatePencilClass {
  constructor(name, color, length, width, company) {
    this.name = name;
    this.color = color;
    this.length = length;
    this.width = width;
    this.company = company;
  }

  erase() {
    document.querySelectorAll("h1").forEach((e) => {
      if (e.style.color === this.color) {
        e.remove();
      }
    });
  }

  write(text) {
    let h1 = document.createElement("h1");
    h1.textContent = text;
    h1.style.color = this.color;
    document.body.appendChild(h1);
  }
}

let pencil3 = new CreatePencilClass("Bonica", "Green", 10, 1, "Bonica PVT LTD");
let pencil4 = new CreatePencilClass(
  "Almaroh",
  "Yellow",
  15,
  2,
  "Almaroh PVT LTD"
);
console.log(pencil3);
console.log(pencil4);

// Class Extends and Super Keyword
class UserClass {
  constructor(name, emnail, address, phone, password) {
    this.name = name;
    this.emnail = emnail;
    this.address = address;
    this.phone = phone;
    this.password = password;
    this.role = "user";
  }

  checkRole() {
    return `You are a ${this.role}`;
  }

  write(text) {
    let h1 = document.createElement("h1");
    h1.textContent = text;
    h1.style.color = this.color;
    document.body.appendChild(h1);
  }
}

class AdminClass extends UserClass {
  constructor(name, emnail, address, phone, password) {
    super(name, emnail, address, phone, password);
    this.role = "admin";
  }

  removeUser(user) {
    document.querySelectorAll("h1").forEach((e) => {
      e.remove();
    });
  }
}

let user5 = new UserClass(
  "John",
  "john@example.com",
  "123 Main St, Anytown, USA",
  "123-456-7890",
  "john123"
);
let user6 = new UserClass(
  "Jane",
  "jane@example.com",
  "456 Main St, Anytown, USA",
  "098-765-4321",
  "jane123"
);
let admin = new AdminClass(
  "Admin",
  "admin@example.com",
  "123 Main St, Anytown, USA",
  "123-456-7890",
  "admin123"
);
console.log(user5);
console.log(user6);
console.log(admin);
// Here we created the class constructor and used the class extends and super keyword for get the inheritence and proeprties from the UserClass. In this case we createad the user class and the admin class. The admin class extends the user class and uses the super keyword to call them constructor. So we can access the userclass using the extend and super keyword acess properties and methods of the user class in the admin class.

// Prototype Inheritance
let animal = {
  name: "Animal",
  color: "Brown",
  age: 10,
  legs: 4,
  eyes: 2,
  eat() {
    console.log("The animal is eating");
  },
};

let dog = Object.create(animal);
console.log(dog);
dog.eat();
// Here we created the animal object and the dog object. The dog object is created using the Object.create method and it inherits the animal object. So we can access the animal object using the dog object.

// Synk & Async Code
console.log("Start");
console.log("Middle");
setTimeout(() => {
  console.log("Processing...");
}, 3000);
console.log("End");
// Here we created the sync code and the async code. The sync code is executed in sequence and the async code is executed in parallel. So the async code is executed after 3 seconds.

function asyncCode(val) {
  setTimeout(() => {
    console.log("value is", val);
  }, Math.floor(Math.random() * 10) * 1000);
}
asyncCode(10);
asyncCode(20);
asyncCode(30);
asyncCode(40);
asyncCode(50);
// Here we created the async code. The async code is executed in parallel. So the async code is executed after the random time between 0 to 10 seconds.

// Async Function using Callback Function
function asyncFunc(func) {
  setTimeout(func, Math.floor(Math.random() * 10) * 1000);
}
asyncFunc(function () {
  console.log("Function says Hello");
});
asyncFunc(function () {
  console.log("Function says How are you?");
});
asyncFunc(function () {
  console.log("Function says What are you doing?");
});
asyncFunc(function () {
  console.log("Function says I am doing good");
});
asyncFunc(function () {
  console.log("Function says nothing much");
});
// Here we created the async function using the callback function. In this case we use the asyncFunc function to execute the callback function after the random time between 0 to 10 seconds.

// Async Function using Callback Hell Pattern
function getProfile(username, cb) {
  console.log(`Fetching profile for ${username}`);
  setTimeout(() => {
    cb({ userId: 31, username, age: 20, city: "New York", country: "USA" });
  }, 2000);
}

function getallPosts(userId, cb) {
  console.log(`Fetching all posts for user id: ${userId}`);
  setTimeout(() => {
    cb({
      userId: userId,
      posts: ["Hey Good Morning", "Hey Good Afternoon", "Hey Good Evening"],
    });
  }, 3000);
}

function getSavedPosts(userId, cb) {
  console.log(`Fetching saved posts for user id: ${userId}`);
  setTimeout(() => {
    cb({
      userId: userId,
      savedposts: ["Morning Post", "Afternoon Post", "Evening Post"],
    });
  }, 4000);
}
// This is the old version of the getProfile function. We use the callback function to fetch the profile data of the user.
// We don't write this code in the modern way because this code is written in the old version of the javascript.

getProfile("John Doe", function (userdata) {
  console.log(userdata);
  console.log(`Hello ${userdata.username}`);
  console.log(`You are ${userdata.age} years old`);
  console.log(`You are from ${userdata.city}, ${userdata.country}`);
  getallPosts(userdata.userId, function (postsdata) {
    console.log(postsdata);
    console.log(`Posts: ${postsdata.posts.join(", ")}`);
    getSavedPosts(userdata.userId, function (savedpostsdata) {
      console.log(savedpostsdata);
      console.log(`Saved posts: ${savedpostsdata.savedposts.join(", ")}`);
    });
  });
});
// Here we created the getProfile function using the callback function. In this case we use the getProfile function to fetch the profile data of the user. We pass the username to the getProfile function and the callback function to the getProfile function. The callback function is executed after the profile data is fetched. We pass the profile data to the callback function. After that we fetch the posts data of the user using the getallPosts function and the callback function to the getallPosts function. The callback function is executed after the posts data is fetched. We pass the posts data to the callback function. Here we used the join method to join the posts data into a string.
// First of all we get the profile data of the user using the getProfile function.
// Then we get the posts data of the user using the getallPosts function.
// Then we get the saved posts data of the user using the getSavedPosts function.
// Every time we get the data of the user, we pass the userId to the function.
// From getProfile function to end of the code, we are using the callback function to get the data of the user and that pattern is called callback hell.

// Promises Pattern
let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    let randomNumber = Math.floor(Math.random() * 10);
    if (randomNumber % 2 === 0) {
      resolve("Promise is resolved with " + randomNumber);
    } else {
      reject("Promise is rejected with " + randomNumber);
    }
  }, 3000);
});

promise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
// Here we created the promise using the Promise constructor. In this case we use the promise to execute the code after the async code is executed. We use the resolve and reject function to resolve and reject the promise. We use the then and catch method to handle the promise. Here promise is going to be only one state either resolved or rejected. If promise is solved then we will get the resolved result and if promise is rejected then we will get the rejected result.

// Async Await Pattern
async function asyncAwaitPattern() {
  try {
    let result = await promise;
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

asyncAwaitPattern();
// Here we created the async function using the await keyword. In this case we use the await keyword to wait for the promise to be resolved or rejected. We use the try and catch method to handle the promise. If promise is resolved then we will get the resolved result and if promise is rejected then we will get the rejected result. Await keyword is only used inside the async function.

// ********** JS Design Patterns **********

// 1. Module & Revealing Module Pattern
let bankInfo = (function () {
  let bankBalance = 12000;

  function checkBalance() {
    console.log(`Your bank balance is ${bankBalance}`);
  }

  function setBalance(amount) {
    bankBalance = amount;
  }

  function deposit(amount) {
    bankBalance += amount;
  }

  function withdraw(amount) {
    if (amount <= bankBalance) {
      bankBalance -= amount;
      console.log(`You have withdrawn ${amount} from your bank balance`);
    } else {
      console.log("You don't have enough balance to withdraw");
    }
  }

  return {
    // checkBalance,
    // setBalance,
    // deposit,
    // withdraw,

    check: checkBalance,
    set: setBalance,
    deposit: deposit,
    withdraw: withdraw,
  };
})();

// bankInfo.checkBalance();
bankInfo.check();
// Here we created the module pattern using the IIFE pattern. In this case our data is private and we can't access the data from outside the function.
// When we use the just function name to access the data in return then we call this as Module Pattern.
// When we use the object name to access the data in return then we call this as Revealing Module Pattern.

// Factory Function Pattern
function createProduct(name, price) {
  let stock = 10;
  return {
    name,
    price,
    buy(quantity) {
      if (quantity <= stock) {
        stock -= quantity;
        console.log(`${quantity} ${name} is bought for ${price * quantity}`);
      } else {
        console.log(`${name} is out of stock`);
      }
    },
    restock(quantity) {
      stock += quantity;
      console.log(`${quantity} ${name} is restocked`);
    },
    getStock() {
      console.log(`${name} has ${stock} in stock`);
    },
  };
}

let product = createProduct("Laptop", 25000);
product.buy(3);

// Observer Pattern
class YoutubeChannel {
  constructor() {
    this.subscribers = [];
  }

  subscriber(user) {
    this.subscribers.push(user);
    user.update(`${user.name}, You have subscribed the channel.`);
  }

  unsubscriber(user) {
    this.subscribers = this.subscribers.filter((sub) => sub !== user);
    user.update(`${user.name}, You have unsubscribed the channel.`);
  }

  notify(message) {
    this.subscribers.forEach((sub) => sub.update(message));
  }
}

class User {
  constructor(name) {
    this.name = name;
  }
  update(data) {
    console.log(`${this.name}, ${data}`);
  }
}

let channelName = new YoutubeChannel();
let ytUser = new User("Demo User");
let ytUser2 = new User("Demo User 2");

channelName.subscriber(ytUser);
channelName.subscriber(ytUser2);

channelName.notify("New video is live on the channel, Please go on and check.");
// Subscriber method add the new user in the subscribers array using the push method and as per similar unsubscriber method remove the user from the array using the filter method.

// ********** JS Debouncing & Throttling **********

// 1. Debouncing
function debounce(fnc, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fnc(...args);
    }, delay);
  };
}

let inputDebounce = document.querySelector("#debounceInput");
inputDebounce.addEventListener(
  "input",
  debounce(function () {
    console.log("Watch Stop.");
  }, 1000)
);
// Here we created the debounce function, this function actual use for the search form validation and window resizing and this function every time use timeout function with return function also this function carry two things fnc and delay time.

// 2. Throttling
function throttle(fnc, delay) {
  let timer = 0;

  return function (...args) {
    let now = Date.now();
    if (now - timer >= delay) {
      timer = now;
      fnc(...args);
    }
  };
}

let inputThrott = document.querySelector("#throttInput");
inputThrott.addEventListener(
  "input",
  throttle(function () {
    console.log("Running");
  }, 1000)
);
