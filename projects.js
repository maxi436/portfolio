async function getRepos(username) {
  const response = await fetch('https://api.github.com/users/' + username + '/repos');
  const json = await response.json();
  return json;
}

const projectImages = ["portfolio", "gh-profile", "comaudio26", "40c3-multistream"];

function loadProjects(repos, blacklist) {
  const grid = document.querySelector(".projects-grid");
  if (!grid) return;

  grid.innerHTML = ""; // Vorherigen Inhalt leeren

  for (const repo of repos) {
    if (blacklist.includes(repo.name)) continue;

    const imageSrc = projectImages.includes(repo.name)
      ? `project-images/${repo.name}.png`
      : "";

    const techStack = repo.topics.length > 0
      ? repo.topics.join(" · ")
      : (repo.language || "");

    const hasOwnWebsite = repo.homepage && !repo.homepage.includes("prasathmani");
    const websiteLink = hasOwnWebsite
      ? `<a href="${repo.homepage}" target="_blank" rel="noopener">Website</a>`
      : "";

    const child = `
      <article class="card">
        <img class="card-image" src="${imageSrc}" alt="Preview of ${repo.name}" />

        <div class="card-content">
          <div class="card-header">
            <strong>${repo.name}</strong>
          </div>

          <p>${repo.description || ""}</p>

          <div class="card-bottom">
            <div class="tech">${techStack}</div>
            <div class="card-links">
              ${websiteLink}
              <a href="${repo.html_url}" target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
        </div>
      </article>
    `;

    grid.innerHTML += child;
  }
}

const blacklist = ["error_docs"];
getRepos("maxi436").then(repos => {
  loadProjects(repos, blacklist);
});
