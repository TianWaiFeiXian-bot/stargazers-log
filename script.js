const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");
const repositoryCount = document.querySelector("#repository-count");

function createRepositoryCard(repository) {
  if (!repository || typeof repository !== "object" || Array.isArray(repository)) {
    throw new TypeError("Repository entry must be an object.");
  }

  if (typeof repository.url !== "string") {
    throw new TypeError("Repository URL must be a string.");
  }

  const url = new URL(repository.url);
  if (url.protocol !== "https:") {
    throw new TypeError("Repository URL must use HTTPS.");
  }

  const item = document.createElement("li");
  item.className = "repository-card";

  const title = document.createElement("h3");
  title.className = "repository-name";
  const link = document.createElement("a");
  link.href = url.href;
  link.textContent = typeof repository.full_name === "string" && repository.full_name.trim()
    ? repository.full_name
    : "Unnamed repository";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  const newTabNotice = document.createElement("span");
  newTabNotice.className = "visually-hidden";
  newTabNotice.textContent = " (opens in a new tab)";
  link.append(newTabNotice);
  title.append(link);

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = typeof repository.description === "string" && repository.description.trim()
    ? repository.description
    : "No description provided.";

  const metadata = document.createElement("p");
  metadata.className = "repository-meta";
  const language = document.createElement("span");
  language.textContent = typeof repository.language === "string" && repository.language.trim()
    ? repository.language
    : "Language not specified";
  const starredDate = document.createElement("span");
  starredDate.textContent = typeof repository.starred_at === "string" && repository.starred_at.trim()
    ? `Starred ${repository.starred_at}`
    : "Star date not available";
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

    const cards = [];
    let invalidEntries = 0;
    for (const repository of repositories) {
      try {
        cards.push(createRepositoryCard(repository));
      } catch (error) {
        invalidEntries += 1;
        console.error("Could not render a starred repository:", error);
      }
    }

    repositoryList.replaceChildren(...cards);
    repositoryCount.textContent = `${cards.length} ${cards.length === 1 ? "repository" : "repositories"}`;
    if (invalidEntries > 0) {
      listStatus.textContent = `Could not display ${invalidEntries} invalid ${invalidEntries === 1 ? "entry" : "entries"}.`;
    } else {
      listStatus.textContent = cards.length ? "" : "No starred repositories yet.";
    }
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    listStatus.textContent = "Could not load repositories. Please try again later.";
  }
}

loadRepositories();
