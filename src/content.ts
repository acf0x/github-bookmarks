import {
  isRepositoryDocument,
  parseRepository,
  type Bookmark,
  type Repository,
  type State,
} from "./domain";
import { readState } from "./store";
import { send } from "./client";
import { Sidebar } from "./sidebar";
import { icon } from "./ui";
import { errorText, resolveLanguage, t, type Key } from "./i18n";
import buttonCss from "./button.css";

const ACTION_LISTS = [
  '[data-testid="repo-header-actions"]',
  "ul.pagehead-actions",
  ".pagehead-actions",
];
const HEADER_FALLBACKS = [
  "#repository-container-header ul",
  '[data-testid="repository-container-header"] .d-flex',
  "#repository-container-header",
  '[data-testid="repository-container-header"]',
  "#repo-title-component",
];

if (!document.querySelector("gh-bookmarks")) {
  void start();
}

async function start(): Promise<void> {
  let state: State;
  try {
    state = await send<State>({ type: "state" });
  } catch {
    return;
  }
  if (document.querySelector("gh-bookmarks")) return;
  const sidebar = new Sidebar(state);
  const buttonStyle = document.createElement("style");
  buttonStyle.dataset.ghb = "button";
  buttonStyle.textContent = buttonCss;
  document.head.append(buttonStyle);
  let current: Repository | null = null;
  let action: HTMLButtonElement | null = null;
  let wrapper: HTMLElement | null = null;
  let lastUrl = "";
  let timer = 0;
  let floating = false;
  let floatTimer = 0;

  function isLanding(): boolean {
    return location.pathname.split("/").filter(Boolean).length === 2;
  }

  function getCurrent(): Repository | null {
    const repo = parseRepository(location.href);
    return repo && isRepositoryDocument(document, repo) ? repo : null;
  }

  function firstVisible(selectors: string[]): HTMLElement | null {
    for (const selector of selectors) {
      const found = Array.from(
        document.querySelectorAll<HTMLElement>(selector),
      ).find((element) => element.getClientRects().length > 0);
      if (found) return found;
    }
    return null;
  }

  function target(): HTMLElement | null {
    const list = firstVisible(ACTION_LISTS);
    if (list || !isLanding()) return list;
    const known = firstVisible(HEADER_FALLBACKS);
    if (known) return known;
    const heading = Array.from(
      document.querySelectorAll<HTMLElement>(
        "header h1, .repohead h1, .pagehead h1, h1",
      ),
    ).find((item) =>
      item.textContent
        ?.toLocaleLowerCase()
        .includes(current?.name.toLocaleLowerCase() ?? "\0"),
    );
    return (
      heading?.closest<HTMLElement>("header, .repohead, .pagehead") ??
      heading?.parentElement ??
      (floating ? document.body : null)
    );
  }

  function placed(): boolean {
    return (
      !!wrapper?.isConnected &&
      !!action?.isConnected &&
      wrapper.parentElement === target()
    );
  }

  const lang = () => resolveLanguage(state.settings.language);
  const tr = (key: Key) => t(lang(), key);

  function updateAction(): void {
    if (!action || !current) return;
    const saved = state.bookmarks.some((item) => item.id === current?.id);
    action.setAttribute("aria-pressed", String(saved));
    action.setAttribute(
      "aria-label",
      tr(saved ? "removeFromFavorites" : "addToFavorites"),
    );
    action.title = tr(saved ? "removeFromFavorites" : "addToFavorites");
    const label = action.querySelector(".ghb-label");
    if (label) label.textContent = tr(saved ? "favorited" : "addFavorite");
    action.classList.toggle("ghb-saved", saved);
  }

  function clearAction(): void {
    wrapper?.remove();
    wrapper = null;
    action = null;
  }

  function injectAction(): void {
    const parent = current ? target() : null;
    if (!parent) {
      clearAction();
      return;
    }
    if (wrapper?.isConnected && wrapper.parentElement === parent) {
      updateAction();
      return;
    }
    clearAction();
    const list = parent.tagName === "UL";
    wrapper = document.createElement(list ? "li" : "span");
    wrapper.className =
      parent === document.body
        ? "ghb-action-wrap ghb-floating"
        : "ghb-action-wrap";
    action = document.createElement("button");
    action.type = "button";
    action.className = "ghb-action";
    action.append(
      icon("bookmark"),
      Object.assign(document.createElement("span"), { className: "ghb-label" }),
    );
    action.addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (!current) return;
      const repo = current;
      const wasSaved = state.bookmarks.some((item) => item.id === repo.id);
      state.bookmarks = wasSaved
        ? state.bookmarks.filter((item) => item.id !== repo.id)
        : [{ ...repo, addedAt: Date.now() }, ...state.bookmarks];
      updateAction();
      sidebar.setState(state);
      sidebar.announce(tr(wasSaved ? "repositoryRemoved" : "repositorySaved"));
      try {
        await send<Bookmark[]>({ type: "toggle", url: repo.url });
      } catch (error) {
        state = await readState();
        sidebar.setState(state);
        updateAction();
        sidebar.announce(errorText(lang(), error));
      }
    });
    wrapper.append(action);
    parent.append(wrapper);
    updateAction();
  }

  function refresh(): void {
    const url = location.href;
    const repo = getCurrent();
    const changed = url !== lastUrl || current?.id !== repo?.id;
    lastUrl = url;
    current = repo;
    if (changed) sidebar.setCurrent(repo);
    if (changed) {
      floating = false;
      window.clearTimeout(floatTimer);
      floatTimer = 0;
    }
    if (changed || (current && !placed())) injectAction();
    if (current && isLanding() && !placed() && !floating && !floatTimer)
      floatTimer = window.setTimeout(() => {
        floatTimer = 0;
        floating = true;
        refresh();
      }, 2500);
  }

  function schedule(): void {
    if (timer) return;
    timer = window.setTimeout(() => {
      timer = 0;
      refresh();
    }, 90);
  }

  refresh();
  const observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true });
  for (const name of [
    "turbo:load",
    "turbo:render",
    "soft-nav:end",
    "pjax:end",
    "popstate",
  ]) {
    window.addEventListener(name, schedule);
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (
      area !== "local" ||
      !["bookmarks", "settings", "hosts", "folders"].some(
        (key) => key in changes,
      )
    )
      return;
    void readState().then((next) => {
      state = next;
      sidebar.setState(state);
      updateAction();
    });
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) schedule();
  });
  window.addEventListener("pagehide", (event) => {
    if (event.persisted) return;
    observer.disconnect();
    window.clearTimeout(timer);
    window.clearTimeout(floatTimer);
    sidebar.destroy();
    clearAction();
    buttonStyle.remove();
  });
}
