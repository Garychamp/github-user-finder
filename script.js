const searchInput = document.querySelector('#searchInput');
const searchBtn = document.querySelector('#searchBtn');
const Profile = document.querySelector('#Profile');
const toggleBtn = document.querySelector("#toggleTheme");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Save preference
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

searchBtn.addEventListener("click", getUser);

searchInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    getUser();
  }
});

async function getUser() {

  const username = searchInput.value;

  profile.innerHTML = "<p>Loading...</p>";

  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    const userData = await userRes.json();

    if (userData.message === "Not Found") {
      profile.innerHTML = "<p>User not found</p>";
      return;
    }

    const repoRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=5`);
    const reposData = await repoRes.json();

    displayUser(userData, reposData);

  } catch (error) {
    profile.innerHTML = "<p>Something went wrong</p>";
  }

}

function displayUser(user, repos) {

  const repoList = repos.map(repo => {
    return `<li>
      <a href="${repo.html_url}" target="_blank">${repo.name}</a>
    </li>`;
  }).join("");

  profile.innerHTML = `
    <img src="${user.avatar_url}" width="150">
    <h2>${user.name || user.login}</h2>
    <p>${user.bio || "No bio available"}</p>
    <p>Followers: ${user.followers}</p>
    <p>Public Repos: ${user.public_repos}</p>
    <a href="${user.html_url}" target="_blank">View Profile</a>

    <h3>Latest Repositories</h3>
    <ul>${repoList}</ul>
  `;
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}



