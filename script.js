const searchInput = document.querySelector('#searchInput');
const searchBtn = document.querySelector('#searchBtn');
const Profile = document.querySelector('#Profile');

searchBtn.addEventListener("click", getUser);

function getUser() {
  const username = searchInput.value;
  console.log(username);
}

