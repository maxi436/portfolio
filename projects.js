const username = "maxi436";

async function getRepos() {
  const response = await fetch('https://github.com' + username + '/repos');
  if (!response.ok) throw new Error(`GitHub Api: ${response.status}`);
  return await response.json();
}

async function getReposJson() {
  const response = await fetch('./repos.json');
  if (!response.ok) throw new Error(`repos.json: ${response.status}`);
  return await response.json();
}

const blacklist = ["error_docs", "SQL-Shell","file-manager"];
let repoData = [];

<<<<<<< HEAD
  grid.innerHTML = ""; // Vorherigen Inhalt leeren

  for (const repo of repos) {
    if (blacklist.includes(repo.name)) continue;

    const image = projectImages.includes(repo.name)
      ? `<img class="card-image" src="project-images/${repo.name}.png" alt="Preview of ${repo.name}" />`
      : "<div class='card-image' style='background-color:#25272c;'></div>";

    const techStack = repo.topics.length > 0
      ? repo.topics.join(" · ")
      : (repo.language || "");

    const hasOwnWebsite = repo.homepage && !repo.homepage.includes("prasathmani");
    const websiteLink = hasOwnWebsite
      ? `<a href="${repo.homepage}" target="_blank" rel="noopener">Website</a>`
      : "";

    const child = `
      <article class="card">
        ${image}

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

const blacklist = ["error_docs", "SQL-Shell","file-manager"];
let repoData = [];

||||||| b0de546
  grid.innerHTML = ""; // Vorherigen Inhalt leeren

  for (const repo of repos) {
    if (blacklist.includes(repo.name)) continue;

    const image = projectImages.includes(repo.name)
      ? `<img class="card-image" src="project-images/${repo.name}.png" alt="Preview of ${repo.name}" />`
      : "<div class='card-image' style='background-color:#25272c;'></div>";

    const techStack = repo.topics.length > 0
      ? repo.topics.join(" · ")
      : (repo.language || "");

    const hasOwnWebsite = repo.homepage && !repo.homepage.includes("prasathmani");
    const websiteLink = hasOwnWebsite
      ? `<a href="${repo.homepage}" target="_blank" rel="noopener">Website</a>`
      : "";

    const child = `
      <article class="card">
        ${image}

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

const blacklist = ["error_docs", "SQL-Shell"];
try {
  getReposJson().then(repos => {
    loadProjects(repos, blacklist);
  });
} catch {
  getRepos().then(repos => {
    loadProjects(repos, blacklist);
  });
}
=======
>>>>>>> 3e35783e739c262814b5ff540b7cc90e378c03b1
getReposJson()
  .catch(() => {
    console.warn("can't acces repos.json: fetching GitHub Api");
    return getRepos();
  })
  .then(repos => {
    repoData = repos;
    loadProjects(repoData, blacklist);
  })
  .catch(err => console.error("Both sources failed:", err));
