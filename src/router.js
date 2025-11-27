import Home, { hydrateHome } from "./pages/home.js";
import About from "./pages/about.js";
import Program from "./pages/program.js";
import Chat, { hydrateChat } from "./pages/chat.js";
import { showChatbox, hideChatbox } from "./components/chatbox.js";

const routes = {
  "/": { view: Home, mount: hydrateHome },
  "/chat": { view: Chat, mount: hydrateChat },

  "/about": { view: About },
  "/program": { view: Program },
};

export function navigateTo(path) {
  history.pushState(null, null, path);
  router();
}

export function router() {
  const path = window.location.pathname;
  const route = routes[path];
  const app = document.getElementById("app");

  if (!route) {
    app.innerHTML = "<h2>404</h2>";
    showChatbox();
    return;
  }

  app.innerHTML = route.view();

  // hide chatbox ONLY on /chat
  if (path === "/chat") hideChatbox();
  else showChatbox();

  if (route.mount) route.mount();
}
