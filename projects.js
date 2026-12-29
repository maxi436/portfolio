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
