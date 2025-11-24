// **** Form Validation JS ****
const form = document.getElementById("authForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const emailMsg = document.getElementById("emailMsg");
const passwordMsg = document.getElementById("passwordMsg");
const confirmMsg = document.getElementById("confirmMsg");
const strengthBar = document.getElementById("strengthBar");
const togglePwd = document.getElementById("togglePwd");
const resetBtn = document.getElementById("resetBtn");
// Here we used the form, email, password, confirmPassword, emailMsg, passwordMsg, confirmMsg, strengthBar, togglePwd, and resetBtn to get the elements from the DOM.

// Email Validation
function validateEmail() {
    const emailValue = email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        emailMsg.textContent = "Email is required.";
        emailMsg.className = "msg error";
        return false;
    } else if (!emailRegex.test(emailValue)) {
        emailMsg.textContent = "Please enter a valid email.";
        emailMsg.className = "msg error";
        return false;
    } else {
        emailMsg.textContent = "✅ Valid email!";
        emailMsg.className = "msg success";
        return true;
    }
}
// Here we used the validateEmail function to validate the email. In this case we used the trim method to remove the spaces from the email and then we used the emailRegex to validate email and also used the if condition to check if the email is empty and then we used the emailMsg to display the error message.

// Password Strength Validation
function checkPasswordStrength() {
    const pass = password.value;
    let strength = 0;

    if (pass.length >= 8) strength += 25;
    if (/[A-Z]/.test(pass)) strength += 25;
    if (/[0-9]/.test(pass)) strength += 25;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 25;

    strengthBar.style.width = strength + "%";

    if (strength < 50) {
        passwordMsg.textContent = "Weak password!";
        passwordMsg.className = "msg error";
    } else if (strength < 100) {
        passwordMsg.textContent = "Good password!";
        passwordMsg.className = "msg success";
    } else {
        passwordMsg.textContent = "Strong password 💪";
        passwordMsg.className = "msg success";
    }

    return strength >= 50;
}
// Here we used the checkPasswordStrength function to check the password strength. In this case we used the password.value to get the password and then we used the if condition to check if the password is empty and then we used the passwordMsg to display the error message also we used the if condition to check if the password is strong or weak or good with the strength variable.

// Confirm Password Validation
function validateConfirmPassword() {
    if (confirmPassword.value === "") {
        confirmMsg.textContent = "Please confirm your password.";
        confirmMsg.className = "msg error";
        return false;
    } else if (confirmPassword.value !== password.value) {
        confirmMsg.textContent = "Passwords do not match.";
        confirmMsg.className = "msg error";
        return false;
    } else {
        confirmMsg.textContent = "✅ Passwords match!";
        confirmMsg.className = "msg success";
        return true;
    }
}
// Here we used the validateConfirmPassword function to validate the confirm password. In this case we used the if condition to check if the confirm password is empty and then we used the confirmMsg to display the error message also we used the if condition to check if the confirm password is not matching with the password and then we used the confirmMsg to display the error message.

// Toggle password visibility
togglePwd.addEventListener("click", () => {
    const isVisible = password.type === "text";
    password.type = isVisible ? "password" : "text";
    togglePwd.textContent = isVisible ? "Show" : "Hide";
    togglePwd.setAttribute("aria-pressed", String(!isVisible));
});
// Here we used the togglePwd function to toggle the password visibility. In this case we used the if condition to check if the password is visible and then we used the password.type to set the password type to password and then we used the togglePwd.textContent to set the text to show and then we used the togglePwd.setAttribute to set the aria-pressed to the opposite of the isVisible variable.

// Reset button
resetBtn.addEventListener("click", () => {
    form.reset();
    [emailMsg, passwordMsg, confirmMsg].forEach(
        (msg) => (msg.textContent = "")
    );
    strengthBar.style.width = "0%";
});
// Here we used the resetBtn function to reset the form. In this case we used the form.reset to reset the form and then we used the forEach method to loop through the emailMsg, passwordMsg, and confirmMsg and then we used the msg.textContent to set the text to empty and then we used the strengthBar.style.width to set the width to 0.

// Real-time validation
email.addEventListener("input", validateEmail);
password.addEventListener("input", checkPasswordStrength);
confirmPassword.addEventListener("input", validateConfirmPassword);
// Here we used the email.addEventListener to add the input event to the email and then we used the password.addEventListener to add the input event to the password and then we used the confirmPassword.addEventListener to add the input event to the confirm password. 

// Form submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailValid = validateEmail();
    const passwordValid = checkPasswordStrength();
    const confirmValid = validateConfirmPassword();

    if (emailValid && passwordValid && confirmValid) {
        alert("✅ Form submitted successfully!");
        form.reset();
        strengthBar.style.width = "0%";
        [emailMsg, passwordMsg, confirmMsg].forEach(
            (msg) => (msg.textContent = "")
        );
    } else {
        alert("❌ Please fix the errors before submitting.");
    }
});
// Here we used the form.addEventListener to add the submit event to the form and then we used the e.preventDefault to prevent the page reload when the form is submitted and then we used the validateEmail, checkPasswordStrength, and validateConfirmPassword functions to validate the email, password, and confirm password and then we used the if condition to check if the email, password, and confirm password are valid and then we used the alert to display the success message and then we used the form.reset to reset the form and then we used the strengthBar.style.width to set the width to 0 and then we used the forEach method to loop through the emailMsg, passwordMsg, and confirmMsg and then we used the msg.textContent to set the text to empty.


// **** Timer and Intervals JS ****
let count = 0;
let seconds = 5;
let downloadTitle = document.querySelector("#downloadTitle");
let progressBar = document.querySelector("#progressBar");
let percentage = document.querySelector("#percentageCount");

// Interval for the download
let interval = setInterval(() => {
    if (count <= 99) {
        count++;
        percentage.textContent = `${count}%`;
        progressBar.style.width = `${count}%`;
    } else {
        clearInterval(interval);
        downloadTitle.textContent = "Downloaded Successfully";
    }
}, (seconds * 1000) / 100);
// Here we used the setInterval to set the interval for the download. In this case we used the if condition to check if the count is less than or equal to 99 and then we used the count++ to increment the count and then we used the percentage.textContent to set the text to the count and then we used the progressBar.style.width to set the width to the count. Also we used the clearInterval to clear the interval when the count is 100 and then we used the downloadTitle.textContent to set the text to Downloaded Successfully.

// Timeout for the download
setTimeout(() => {
    document.querySelector(".container").style.display = "none";
}, 8000);
// Here we used the setTimeout to set the timeout for the download. In this case we used the document.querySelector to select the container and then we used the style.display to set the display to none after 8 seconds.


// **** Toaster JS ****
function createToaster(config) {
    return function (notifyMessage, notifyType) {
        let toasterContainer = document.querySelector(".toaster-container");
        let toasterCard = document.createElement("div");
        let toasterMessage = document.createElement("p");
        toasterMessage.className = "toaster-message";
        toasterCard.className = `toaster ${notifyType === "success" ? "success" : notifyType === "warning" ? "warning" : notifyType === "error" ? "error" : "toaster"}`;
        toasterMessage.textContent = notifyMessage;
        toasterCard.appendChild(toasterMessage);
        toasterContainer.appendChild(toasterCard);
        if (config.positionY !== "top" || config.positionX !== "left") {
            toasterContainer.className += ` ${config.positionY === "bottom" ? "bottom" : "top"} ${config.positionX === "right" ? "right" : "left"}`;
        }
        setTimeout(() => {
            toasterContainer.removeChild(toasterCard);
        }, config.duration * 1000);
    }
}
// Here first we created the createToaster function to create the toaster. In this case we used the closure function and also here we change the posiitons of the toaster container dynamically using the className with the if condition, classname changed with the chaining method. Also we used the setTimeout to remove the toaster-card after the duration.

let toaster = createToaster({
    positionY: "top",
    positionX: "right",
    duration: 3,
    type: "success" || "warning" || "error" || "toaster"
});
// Here we created the toaster variable to create the toaster. In this case we used the createToaster function to create the toaster. Also we used the positionY to set the positionY to top and then we used the positionX to set the positionX to right and then we used the duration to set the duration to 3 and then we used the type to set the type to success or warning or error or toaster.

toaster("Here is a Toaster", "toaster");

setTimeout(() => {
    toaster("Here is a Success Toaster", "success");
}, 1000);

setTimeout(() => {
    toaster("Here is a Warning Toaster", "warning");
}, 2000);

setTimeout(() => {
    toaster("Here is a Error Toaster", "error");
}, 3000);
// Here we used the setTimeout to set the timeout for the toaster.       

// **** Add User Concept JS with using This keyword ****
// let usersGrid = document.querySelector(".users");
// let formContainer = document.querySelector(".formContainer");
// let userName = document.querySelector("#name");
// let userRole = document.querySelector("#role");
// let userBio = document.querySelector("#bio");
// let userPhoto = document.querySelector("#photo");

// const userManager = {
//     users: [],
//     init: function () {
//         formContainer.addEventListener("submit", this.submitForm.bind(this));
//     },
//     submitForm: function (e) {
//         e.preventDefault();
//         this.adduser();
//     },
//     adduser: function () {
//         this.users.push({
//             name: userName.value,
//             role: userRole.value,
//             bio: userBio.value,
//             photo: userPhoto.value,
//         })
//         formContainer.reset();
//         this.renderUsers();
//     },
//     renderUsers: function () {
//         usersGrid.innerHTML = "";
//         this.users.forEach((user) => {
//             const userCard = document.createElement("div");
//             userCard.className = "bg/white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 border border-blue-100 hover:scale-105 transition";

//             const userPhoto = document.createElement("img");
//             userPhoto.className = "w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow";
//             userPhoto.src = user.photo;
//             userPhoto.alt = user.name;
//             userCard.appendChild(userPhoto);

//             const userName = document.createElement("h2");
//             userName.className = "text-2xl font-bold mb-1 text-blue-700";
//             userName.textContent = user.name;
//             userCard.appendChild(userName);

//             const userRole = document.createElement("p");
//             userRole.className = "text-purple-500 mb-2 font-medium";
//             userRole.textContent = user.role;
//             userCard.appendChild(userRole);

//             const userBio = document.createElement("p");
//             userBio.className = "text-gray-700 text-center";
//             userBio.textContent = user.bio;
//             userCard.appendChild(userBio);

//             usersGrid.appendChild(userCard);
//             userCard.addEventListener("click", () => {
//                 this.removeUser(user);
//             });
//         });
//     },
//     removeUser: function (user) {
//         this.users.splice(user.index, 1);
//         this.renderUsers();
//         alert("User removed successfully");
//     },
// };

// userManager.init();
// Here we used the userManager.init function to initialize the user manager. In this case when we run the code, we will run init function first.


// First of all we create the userManager object and then we create the empty users array and then we created the init function and adduser-removeUser function. 
// Now we call the init function to initialize the user manager. Now we add event listener to the form container and then we call the submitform function and bind the this keyword to the userManager object. 
// Here bind method return a new function with usermanager object. Also we used the preventDefault method to prevent the page reload when the form is submitted. 
// Now we push the user data to the users array using the push method and then we reset the form using the reset method. After that we call the addUser function in the submitForm function.
// Now we create the renderUsers function and then we used the forEach method to iterate over the users array and then we created the userCard div and then we used the template rendering to render the users data in the userCard div. Here we used the appendChild method to append the userCard div to the users div.
// After that all of things we call the renderUsers function in the adduser function.
// RemoveUser function is used to remove the user from the users array using the splice method and then we call the renderUsers function to render the users data. Splice method mostly used to remove the element from the array by passing the index of the element to remove.


// const usersGrid = document.querySelector(".users");
// const formContainer = document.querySelector(".formContainer");
// const userName = document.querySelector("#name");
// const userRole = document.querySelector("#role");
// const userBio = document.querySelector("#bio");
// const userPhoto = document.querySelector("#photo");

// const userManager = {
//   users: [],

//   init() {
//     formContainer.addEventListener("submit", (e) => {
//       e.preventDefault();
//       this.addUser();
//     });
//   },

//   addUser() {
//     const name = userName.value.trim();
//     const role = userRole.value.trim();
//     const bio = userBio.value.trim();
//     const photo = userPhoto.value.trim() || "https://via.placeholder.com/100";

//     // ✅ basic validation
//     if (!name || !role) {
//       alert("Please fill in both name and role.");
//       return;
//     }

//     // ✅ add new user object
//     this.users.push({ name, role, bio, photo });

//     // ✅ reset form & render users
//     formContainer.reset();
//     this.renderUsers();
//   },

//   renderUsers() {
//     usersGrid.innerHTML = "";

//     this.users.forEach((user, index) => {
//       const userCard = document.createElement("div");
//       userCard.className =
//         "bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:scale-105 transition cursor-pointer";

//       // Photo
//       const img = document.createElement("img");
//       img.className =
//         "w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow";
//       img.src = user.photo;
//       img.alt = user.name;
//       userCard.appendChild(img);

//       // Name
//       const nameEl = document.createElement("h2");
//       nameEl.className = "text-2xl font-bold mb-1 text-blue-700";
//       nameEl.textContent = user.name;
//       userCard.appendChild(nameEl);

//       // Role
//       const roleEl = document.createElement("p");
//       roleEl.className = "text-purple-500 mb-2 font-medium";
//       roleEl.textContent = user.role;
//       userCard.appendChild(roleEl);

//       // Bio
//       const bioEl = document.createElement("p");
//       bioEl.className = "text-gray-700 text-center";
//       bioEl.textContent = user.bio;
//       userCard.appendChild(bioEl);

//       // Append card to grid
//       usersGrid.appendChild(userCard);

//       // ✅ Event listener to remove user by index (not object)
//       userCard.addEventListener("click", () => this.removeUser(index));
//     });
//   },

//   removeUser(index) {
//     if (index >= 0 && index < this.users.length) {
//       this.users.splice(index, 1);
//       this.renderUsers();
//       alert("User removed successfully");
//     }
//   },
// };

// userManager.init();

const usersGrid = document.querySelector(".users");
const formContainer = document.querySelector(".formContainer");
const userName = document.querySelector("#name");
const userRole = document.querySelector("#role");
const userBio = document.querySelector("#bio");
const userPhoto = document.querySelector("#photo");

const userManager = {
    users: [],

    init() {
        formContainer.addEventListener("submit", (e) => {
            e.preventDefault();
            this.addUser();
        });
    },

    addUser() {
        const name = userName.value.trim();
        const role = userRole.value.trim();
        const bio = userBio.value.trim();
        const photo = userPhoto.value.trim() || "https://via.placeholder.com/100";

        // ✅ basic validation
        if (!name || !role) {
            alert("Please fill in both Name and Role fields!");
            return;
        }

        // ✅ add new user object
        this.users.push({ name, role, bio, photo });

        // ✅ reset form & render users
        formContainer.reset();
        this.renderUsers();
    },

    renderUsers() {
        usersGrid.innerHTML = "";

        this.users.forEach((user, index) => {
            const userCard = document.createElement("div");
            userCard.className =
                "bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:scale-105 transition";

            // User Photo
            const img = document.createElement("img");
            img.className =
                "w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow";
            img.src = user.photo;
            img.alt = user.name;
            userCard.appendChild(img);

            // User Name
            const nameEl = document.createElement("h2");
            nameEl.className = "text-2xl font-bold mb-1 text-blue-700";
            nameEl.textContent = user.name;
            userCard.appendChild(nameEl);

            // User Role
            const roleEl = document.createElement("p");
            roleEl.className = "text-purple-500 mb-2 font-medium";
            roleEl.textContent = user.role;
            userCard.appendChild(roleEl);

            // User Bio
            const bioEl = document.createElement("p");
            bioEl.className = "text-gray-700 text-center mb-4";
            bioEl.textContent = user.bio;
            userCard.appendChild(bioEl);

            // 🗑️ Delete Button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className =
                "mt-2 px-5 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition";
            deleteBtn.addEventListener("click", (e) => {
                e.stopPropagation(); // prevent event bubbling
                this.removeUser(index);
            });
            userCard.appendChild(deleteBtn);

            usersGrid.appendChild(userCard);
        });
    },

    removeUser(index) {
        if (index >= 0 && index < this.users.length) {
            const confirmed = confirm("Are you sure you want to delete this user?");
            if (confirmed) {
                this.users.splice(index, 1);
                this.renderUsers();
                alert("User removed successfully!");
            }
        }
    },
};

userManager.init();

// **** Fetch Data From API ****

// fetch("https://randomuser.me/api/").then((rawdata) => {
//     return rawdata.json();
// }).then((data) => {
//     console.log(data.results[0].name.first);
// }).catch((error) => {
//     console.log(error);
// });

fetch("https://randomuser.me/api/?results=10").then((rawdata) => rawdata.json()).then((data) => console.log(data.results)).catch((error) => console.log(error));
// This above code method is impleset return method.

// Here we used the fetch function to fetch the data from the API. In this case we used the fetch function to fetch the data from the API and then we used the then method to get the data and then we used the json method to parse the data and then we used the console.log to log the data. Also we used the catch method to catch the error and then we used the console.log to log the error.

function fetchDataFromAPI() {
    fetch("https://randomuser.me/api/?results=12")
        .then((rawdata) => rawdata.json())
        .then((data) => {
            data.results.forEach((user) => {
                const userCard = document.createElement("div");
                userCard.className = "bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:scale-105 transition";

                const img = document.createElement("img");
                img.className = "w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow";
                img.src = user.picture.large;
                img.alt = user.name.title + " " + user.name.first + " " + user.name.last;
                userCard.appendChild(img);

                const nameEl = document.createElement("h2");
                nameEl.className = "text-2xl font-bold mb-1 text-blue-700";
                nameEl.textContent = user.name.title + " " + user.name.first + " " + user.name.last;
                userCard.appendChild(nameEl);

                const emailEl = document.createElement("p");
                emailEl.className = "text-gray-700 text-center mb-2";
                emailEl.textContent = user.email;
                userCard.appendChild(emailEl);

                const bioEl = document.createElement("p");
                bioEl.className = "text-gray-700 text-center mb-2";
                bioEl.textContent = user.location.city + ", " + user.location.state + ", " + user.location.country;
                userCard.appendChild(bioEl);

                const roleEl = document.createElement("p");
                roleEl.className = "text-purple-500 mb-4 font-bold capitalize";
                roleEl.textContent = user.gender;
                userCard.appendChild(roleEl);


                const deleteBtn = document.createElement("button");
                deleteBtn.innerHTML = '<i class="fas fa-trash-alt mr-2"></i>Delete';
                deleteBtn.className = "mt-2 px-5 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-all duration-200 flex items-center justify-center gap-2 font-medium hover:scale-105";
                deleteBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    // Add confirmation with icon
                    if (confirm("Are you sure you want to delete this user?")) {
                        userCard.remove();
                    }
                });
                userCard.appendChild(deleteBtn);

                document.querySelector(".users-grid-outer").appendChild(userCard);
            });
        })
}

// Enhanced button functionality with icons
const fetchBtn = document.getElementById("fetchBtn");
const refreshIcon = document.getElementById("refreshIcon");
const refreshText = document.getElementById("refreshText");

fetchBtn.addEventListener("click", () => {
    // Add loading state
    fetchBtn.disabled = true;
    refreshIcon.classList.add("animate-spin");
    refreshText.textContent = "Loading...";
    fetchBtn.classList.add("opacity-75", "cursor-not-allowed", "btn-loading");
    
    // Clear existing users
    document.querySelector(".users-grid-outer").innerHTML = "";
    
    // Fetch new data
    fetchDataFromAPI();
    
    // Reset button state after a delay
    setTimeout(() => {
        fetchBtn.disabled = false;
        refreshIcon.classList.remove("animate-spin");
        refreshText.textContent = "Refresh Data";
        fetchBtn.classList.remove("opacity-75", "cursor-not-allowed", "btn-loading");
    }, 2000);
});

fetchDataFromAPI();
// Here we called the fetchDataFromAPI function to fetch the data from the API and change the data in json format from rawdata to data.  In this case we used the forEach method to iterate over the data and then we created the userCard div and then we used the template rendering to render the data to the DOM. After completed the data fetching we added the refresh button to refresh the empty the users-grid-outer div for new data fetching.

// Fetch Data Using Form Submit Event Listener
const fetchForm = document.getElementById("fetchForm");
const fetchName = document.getElementById("fetchName");
const fetchEmail = document.getElementById("fetchEmail");
const fetchPassword = document.getElementById("fetchPassword");

fetchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    fetch("url", {
        method: "POST",
        body: JSON.stringify({
            name: fetchName.value.trim(),
            email: fetchEmail.value,
            password: fetchPassword.value,
        }),
    })
});
// Here we send the data to the server using the fetch function and then we used the post method to send the data to the server and then we used the body to send the data to the server. In this case we used the JSON.stringify method to send the data to the server.