const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone",
  },
  {
    name: "amita mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens 💭🖤 | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn 💅 | filter free soul",
  },
  {
    name: "diya bansal",
    pic: "https://i.pinimg.com/736x/74/b0/67/74b067e6c5ece09d99f68c42c5f6754e.jpg",
    bio: "a little chaos, a lot of art 🎨✨ | just vibes",
  },
  {
    name: "tanay rawat",
    pic: "https://i.pinimg.com/736x/9b/78/b9/9b78b95425278ee37e88869b8c5fb2c6.jpg",
    bio: "don’t text, just vibe 🪩 | soft heart, sharp mind",
  },
  {
    name: "mohit chhabra",
    pic: "https://i.pinimg.com/736x/22/8b/cf/228bcf5a0800f813cd1744d4ccbf01ea.jpg",
    bio: "aesthetic overload 📸🕊️ | living in lowercase",
  },
];
// Here we have used the users array to store the users data.

const cardsContainer = document.querySelector(".cards");
const input = document.querySelector(".inp");
// Here we have used the cardsContainer and input to get the elements from the DOM.

// Function to render user cards
function renderUsers(userList) {
  cardsContainer.innerHTML = userList
    .map(
      (user) => `
      <div class="card">
        <img src="${user.pic}" class="bg-img" alt="${user.name}">
        <div class="blurred-layer" style="background-image:url('${user.pic}')"></div>
        <div class="content">
          <h3>${user.name}</h3>
          <p>${user.bio}</p>
        </div>
      </div>
    `
    )
    .join("");
}
// Here we have used the renderUsers function to render the users data. In this case we have used the map method to iterate over the users array and then we have used the template rendering to render the users data in the cardsContainer and then we have used the join method to join the array into a string.

// Initial rendering
renderUsers(users);

// Filter users dynamically on input
input.addEventListener("input", () => {
  const query = input.value.toLowerCase().trim();
  const filtered = users.filter((user) =>
    user.name.toLowerCase().startsWith(query)
  );
  renderUsers(filtered);
});
// Here we have used the input event listener to filter the users data. In this case we have used the filter method to filter the users data and then we have used the startsWith method to check if the user name starts with the input value.