"use strict";

const GITHUB_USERNAME = "flowfoot17";
const GITHUB_API_URL =
  `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;

let repositories = [];

const renderRepositories = (items) => {
  const container = document.querySelector("#projects-grid");
  if (!container) return;

  container.replaceChildren();

  const cards = items.map(({ name, description: summary, language: codeLanguage, stargazers_count, html_url }) => {
    const article = document.createElement("article");
    article.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = name;

    const description = document.createElement("p");
    description.textContent = summary || "프로젝트 설명이 등록되지 않았습니다.";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const language = document.createElement("span");
    language.textContent = codeLanguage || "언어 미지정";

    const stars = document.createElement("span");
    stars.textContent = `★ ${stargazers_count}`;

    meta.append(language, stars);

    const link = document.createElement("a");
    link.href = html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "저장소 보기 ↗";

    article.append(title, description, meta, link);
    return article;
  });

  container.append(...cards);
};
const getJavaScriptRepositories = (items) => {
  return items.filter((repo) => repo.language === "JavaScript");
};

const setApiStatus = (message, state) => {
  const status = document.querySelector("#github-status");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = state;
};

const loadRepositories = async () => {
  const retryButton = document.querySelector("#github-retry");
  const container = document.querySelector("#projects-grid");

  setApiStatus("프로젝트를 불러오는 중입니다...", "loading");
  if (retryButton) retryButton.hidden = true;
  if (container) container.replaceChildren();

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub API 응답 오류: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      repositories = [];
      setApiStatus("표시할 프로젝트가 없습니다.", "empty");
      return;
    }

    repositories = data;
    renderRepositories(repositories);
    setApiStatus(`${repositories.length}개의 공개 저장소를 불러왔습니다.`, "success");
  } catch (error) {
    console.error("GitHub API 오류:", error);
    setApiStatus("프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.", "error");
    if (retryButton) retryButton.hidden = false;
  }
};

const initializeGitHub = () => {
  const retryButton = document.querySelector("#github-retry");
  retryButton?.addEventListener("click", loadRepositories);

  const profileLink = document.querySelector("#github-profile-link");
  if (profileLink) {
    profileLink.href = `https://github.com/${GITHUB_USERNAME}`;
  }

  loadRepositories();
};
