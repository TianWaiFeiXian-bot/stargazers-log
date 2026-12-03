const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");
const repositoryCount = document.querySelector("#repository-count");

function createRepositoryCard(repository) {
  const item = document.createElement("li");
  item.className = "repository-card";

  const title = document.createElement("h3");
  title.className = "repository-name";
  const link = document.createElement("a");
  link.href = repository.url;
  link.textContent = repository.full_name;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  title.append(link);

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description || "No description provided.";

  const metadata = document.createElement("p");
  metadata.className = "repository-meta";
  const language = document.createElement("span");
  language.textContent = repository.language.trim() || "Language not specified";
  const starredDate = document.createElement("span");
  starredDate.textContent = `Starred ${repository.starred_at}`;
  metadata.append(language, starredDate);

  item.append(title, description, metadata);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    repositoryList.replaceChildren(...repositories.map(createRepositoryCard));
    repositoryCount.textContent = `${repositories.length} repositories`;
    listStatus.textContent = repositories.length ? "" : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    listStatus.textContent = "Could not load repositories. Please try again later.";
  }
}

loadRepositories();
