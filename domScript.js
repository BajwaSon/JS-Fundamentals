// ********** Document Object Model **********

// 1. Document Object Model Declaration
let doc = document;
document.getElementById("id");
document.getElementsByClassName("className");
document.getElementsByTagName("tagName");
document.querySelector("selector");
document.querySelectorAll("selector");

// 2. Document getElementById
let element = document.getElementById("id");

// 3. Document getElementsByClassName
let elements = document.getElementsByClassName("className");

// 4. Document querySelector
let element2 = document.querySelector("selector");

// 5. Document querySelectorAll
let elements3 = document.querySelectorAll("selector");

// 6. innerText method
// let text = document.querySelector("h1").innerText;
// document.querySelector("h1").innerText = "Hello World";

// let text = document.querySelector("h1");
// text.innerText = "Hello World";

// 7. textContent method
// let text2 = document.querySelector("h1").textContent;
// document.querySelector("h1").textContent = "Hello World";

// 8. innerHTML method
// let html = document.querySelector("h1").innerHTML;
// document.querySelector("h1").innerHTML = "Hello World";

// let textHtml = document.querySelector("h1");
// textHtml.innerHTML = "Hello World";

// 9. setAttribute method
let hrefAttribute = document.querySelector("a");
hrefAttribute.setAttribute("href", "https://pinterest.com");

let imgAttribute = document.querySelector("img");
imgAttribute.setAttribute("src", "https://picsum.photos/200/300");

let buttonAttribute = document.querySelector("button");
buttonAttribute.setAttribute("download", "https://picsum.photos/200/300");

// 10. getAttribute method
// let attribute = document.querySelector("img").getAttribute("src");
// document.querySelector("img").getAttribute("src");

let attribute = document.querySelector("img");
attribute.getAttribute("src");
console.log(attribute.getAttribute("src"));

// 11. removeAttribute method
let remAttribute = document.querySelector("img");
remAttribute.removeAttribute("id");

let remAttributeA = document.querySelector("a");
remAttributeA.removeAttribute("id");

let remAttributeBtn = document.querySelector("button");
remAttributeBtn.removeAttribute("id");

// 12. createElement/append/prepend/remove method
let createElement = document.createElement("img");
createElement.setAttribute("src", "https://images.pexels.com/photos/4709846/pexels-photo-4709846.jpeg");
createElement.setAttribute("width", "100%",);
// document.body.append(createElement);
document.querySelector("body").append(createElement);

let createElementA = document.createElement("img");
createElementA.setAttribute("src", "https://images.pexels.com/photos/34212896/pexels-photo-34212896.jpeg");
createElementA.setAttribute("width", "100%");
// document.body.prepend(createElementA);
document.querySelector("body").prepend(createElementA);

// let removeElement = document.querySelector("img");
// removeElement.remove();

// 13. classList method
let dummyElement = document.createElement("div");
dummyElement.classList.add("dummy", "removedummy");
// This method adds the class to the element.
document.querySelector("body").append(dummyElement);
dummyElement.style.backgroundColor = "grey";
dummyElement.style.padding = "10px";
dummyElement.style.borderRadius = "5px";
dummyElement.style.border = "1px solid black";
dummyElement.style.width = "100%";
dummyElement.style.height = "100px";
dummyElement.style.display = "flex";
dummyElement.style.alignItems = "center";
dummyElement.style.justifyContent = "center";
// This style is applied to the element. In this case we add the style to the element.

let createdummyText = document.createElement("h2");
createdummyText.innerText = "This is a dyanmic dummy text";
dummyElement.appendChild(createdummyText);

// dummyElement.classList.remove("removedummy");
// This method removes the class from the element.

// dummyElement.classList.toggle("dummy");
// This method toggles the class of the element. If the class is present, it will be removed and if the class is not present, it will be added.

// dummyElement.classList.contains("dummy");
// This method returns a boolean value.

// 14. Element with loop methods
// forEach method using querySelectorAll
let fruits = document.querySelectorAll("li");
fruits.forEach((fruit, index) => {
    fruit.style.backgroundColor = "grey";
    fruit.style.padding = "10px";
    fruit.style.borderRadius = "5px";
    fruit.style.border = "1px solid black";
    console.log(fruit.textContent, index);
});
// In this case we have used the forEach method to iterate over the fruits and apply the style to the fruits and also print the text content and index of the fruits in console.

// for loop method using querySelectorAll
for (let i = 0; i < fruits.length; i++) {
    fruits[i].style.backgroundColor = "grey";
    fruits[i].style.padding = "10px";
    fruits[i].style.borderRadius = "5px";
    fruits[i].style.border = "1px solid black";
    console.log(fruits[i].textContent, i);
}
// In this case we have used the for loop to iterate over the fruits and apply the style to the fruits and also print the text content and index of the fruits in console.

// while loop method using querySelectorAll
let j = 0;
while (j < fruits.length) {
    fruits[j].style.backgroundColor = "grey";
    fruits[j].style.padding = "10px";
    fruits[j].style.borderRadius = "5px";
    fruits[j].style.border = "1px solid black";
    console.log(fruits[j].textContent, j);
    j++;
}
// In this case we have used the while loop to iterate over the fruits and apply the style to the fruits and also print the text content and index of the fruits in console.

// ********** Event Listeners **********
// 1. Add Event Listener
// let buttonclick = document.querySelector("#eventClickButton");
// buttonclick.addEventListener("click", () => {
//     console.log("Button clicked");
//     buttonclick.style.backgroundColor = "red";
// });
// In this case we have used the addEventListener method to add the event listener to the button and the function to be executed when the button is clicked.

// 2. Remove Event Listener
let buttonclick1 = document.querySelector("#eventClickButton");

function buttonClick() {
    console.log("Button clicked");
    buttonclick1.style.backgroundColor = "red";
}
buttonclick1.addEventListener("click", buttonClick);
buttonclick1.removeEventListener("click", buttonClick);
// When we use the removeEventListener method, the event listener is removed from the button and the function to be executed when the button is clicked is also removed. In this case the button will not change its color when it is clicked.

// Input Event Listener
let inputValue = document.querySelector("#inputValue");
let inputValueOutput = document.querySelector("#inputValueOutput");
inputValue.addEventListener("input", (e) => {
    // console.log(e.target.value);
    inputValueOutput.textContent = `${e.target.value}`;
});
// Here we have used the input event listener to display the value in the input box.

// let inputValue = document.querySelector("#inputValue");
// inputValue.addEventListener("input", (e)=> {
//     if(e.data !== null){
//         console.log(e.data);
//     } 
// });

// Change Event Listener 
let selectValue = document.querySelector("#selectValue");
let selectValueLabel = document.querySelector("#selectValueLabel");
selectValue.addEventListener("change", (e) => {
    selectValueLabel.textContent = `${e.target.value} is selected`;
});
// Here we have used the change event listener to select the value from the select box and display the value in the label.

// Keydown Change Event Listener
let keyValueOutput = document.querySelector("#keyValueOutput");
let keydownwnEvent = window.addEventListener("keydown", (e) => {
    // console.log(e.key);
    if (e.key === " ") {
        keyValueOutput.textContent = "Space";
    } else {
        keyValueOutput.textContent = `${e.key}`;
    }
});
// Here we have used the keydown event listener to display the key pressed in the key value output. In this case we have used event listener on the window.

// Change File Event Listener
let fileValue = document.querySelector("#fileValue");
let fileValueButton = document.querySelector("#fileValueButton");
let fileValueOutput = document.querySelector("#fileValueOutput");

fileValueButton.addEventListener("click", (e) => {
    fileValue.click();
});

fileValue.addEventListener("change", (e) => {
    const fileName = e.target.files[0];
    if (fileName) {
        fileValueOutput.textContent = `File selected: ${fileName.name}`;
    }
});
// Here we have used the change event listener to display the file selected in the file value output. In this case we used const fileName to get the file name and then we used if condition to check if the file is selected and then we used textContent to display the file name.

// Form Submit Event Listener
let inputForm = document.querySelector("#inputForm");
let allInputFields = document.querySelectorAll("#inputForm input");
let formDetailsBlock = document.querySelector("#formDetailsBlock");

inputForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // In this case we have used the preventDefault method to prevent the page reload when the form is submitted.
    console.log(allInputFields);

    let formInfoCard = document.createElement("div");
    formInfoCard.classList.add("forminfocard");

    let userProfilePicture = document.createElement("div");
    userProfilePicture.classList.add("userprofilepicture");

    let userProfile = document.createElement("img");
    userProfile.setAttribute("src", allInputFields[0].value);
    userProfile.setAttribute("alt", "User Profile Picture");

    let userInfoCard = document.createElement("div");
    userInfoCard.classList.add("userinfoblock");

    let userName = document.createElement("h5");
    userName.innerHTML = `Name: <span>${allInputFields[1].value}</span>`;

    let userEmail = document.createElement("h5");
    userEmail.innerHTML = `Email: <span>${allInputFields[2].value}</span>`;

    let userPhone = document.createElement("h5");
    userPhone.innerHTML = `Phone: <span>${allInputFields[3].value}</span>`;

    let userAge = document.createElement("h5");
    userAge.innerHTML = `Age: <span>${allInputFields[4].value}</span>`;

    let userAddress = document.createElement("h5");
    userAddress.innerHTML = `Address: <span>${allInputFields[5].value}</span>`;

    let userInfo = document.createElement("h5");
    userInfo.innerHTML = `Info: <span>${allInputFields[6].value}</span>`;

    formInfoCard.appendChild(userProfilePicture);
    userProfilePicture.appendChild(userProfile);
    formInfoCard.appendChild(userInfoCard);
    userInfoCard.appendChild(userName);
    userInfoCard.appendChild(userEmail);
    userInfoCard.appendChild(userPhone);
    userInfoCard.appendChild(userAge);
    userInfoCard.appendChild(userAddress);
    userInfoCard.appendChild(userInfo);

    formDetailsBlock.appendChild(formInfoCard);

    allInputFields.forEach((e) => {
        if (e.type !== "submit") {
            e.value = "";
        }
    })
    // In this case we have used the forEach method to iterate over the input fields and set the value to empty when the form is submitted.
})
// Here we have used the submit event listener to submit the form and display the form details in the form details block. In this case we have remove the page reload when the form is submitted and we have also used the innerHTML method to display the form details in the form details block.

// Mouseover Event Listener
let mouseoverValueOutput = document.querySelector("#mouseoverValueOutput");
mouseoverValueOutput.addEventListener("mouseover", (e) => {
    mouseoverValueOutput.style.backgroundColor = "#5e5e5e";
});
mouseoverValueOutput.addEventListener("mouseout", (e) => {
    mouseoverValueOutput.style.backgroundColor = "#282828";
});
// Here we used the mouseover and mouseout event listener to change the background color of the mouseover value output. In this case when the mouse is the over on div the background color changes to changed and when the mouse is out of the div the background color changes to original.

// Mousemove Event Listener
let mouseMoveCursor = document.querySelector("#mouseMoveCursor");
window.addEventListener("mousemove", (e) => {
    mouseMoveCursor.style.top = e.clientY + "px";
    mouseMoveCursor.style.left = e.clientX + "px";
});
// Here we used the mousemove event for move to cursor position on the mousemove cursor div. In this case mousemovecursor div moving to the cursor position.

// Input Field Counter 
let inputCounter = document.querySelector("#inputCounter");
let counterLeft = document.querySelector("#counterLeft");
inputCounter.addEventListener("input", (e) => {
    counterLeft.textContent = `${20 - e.target.value.length}`;
    if(e.target.value.length >= 20){
        counterLeft.style.color = "red";
    }
    else{
        counterLeft.style.color = "white";
    }
});
// Here we used the input event listener to display the number of characters left in the input field. In this case we used the input event listener to display the number of characters left in the input field.
