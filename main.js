(function () {
  "use strict";

  var sidebar = document.getElementById("sidebar");
  var backdrop = document.getElementById("backdrop");
  var menuOpen = document.getElementById("menuOpen");
  var menuClose = document.getElementById("menuClose");
  var chatPanel = document.getElementById("chatPanel");
  var chatFab = document.getElementById("chatFab");
  var chatClose = document.getElementById("chatClose");
  var chatFromDrawer = document.getElementById("chatFromDrawer");
  var chatClear = document.getElementById("chatClear");
  var chatPanelBody = document.getElementById("chatPanelBody");
  var navLinks = document.querySelectorAll("[data-nav]");

  var state = { drawerOpen: false, chatOpen: false };

  function updateBackdrop() {
    var anyOpen = state.drawerOpen || state.chatOpen;
    backdrop.classList.toggle("is-visible", anyOpen);
    document.body.style.overflow = anyOpen ? "hidden" : "";
  }

  function openDrawer() {
    state.drawerOpen = true;
    sidebar.classList.add("is-open");
    menuOpen.setAttribute("aria-expanded", "true");
    updateBackdrop();
  }

  function closeDrawer() {
    state.drawerOpen = false;
    sidebar.classList.remove("is-open");
    menuOpen.setAttribute("aria-expanded", "false");
    updateBackdrop();
  }

  function openChat() {
    state.chatOpen = true;
    chatPanel.classList.add("is-open");
    chatFab.setAttribute("aria-expanded", "true");
    updateBackdrop();
  }

  function closeChat() {
    state.chatOpen = false;
    chatPanel.classList.remove("is-open");
    chatFab.setAttribute("aria-expanded", "false");
    updateBackdrop();
  }

  menuOpen.addEventListener("click", function () {
    state.drawerOpen ? closeDrawer() : openDrawer();
  });
  menuClose.addEventListener("click", closeDrawer);

  chatFab.addEventListener("click", function () {
    state.chatOpen ? closeChat() : openChat();
    if (state.drawerOpen) closeDrawer();
  });
  chatClose.addEventListener("click", closeChat);
  chatFromDrawer.addEventListener("click", function () {
    closeDrawer();
    openChat();
  });

  // Clear conversation: reloading the embedded bot's iframe resets its
  // session for most providers (Tawk.to, Landbot, Voiceflow, Chatbase, etc.),
  // since their conversation state lives inside that iframe's own page load.
  chatClear.addEventListener("click", function () {
    var iframe = chatPanelBody.querySelector("iframe");
    if (!iframe) return; // nothing connected yet — nothing to clear
    var src = iframe.getAttribute("src");
    iframe.setAttribute("src", "about:blank");
    window.setTimeout(function () {
      iframe.setAttribute("src", src);
    }, 60);
  });

  // Tapping the backdrop closes whichever is open
  backdrop.addEventListener("click", function () {
    if (state.drawerOpen) closeDrawer();
    if (state.chatOpen) closeChat();
  });

  // Tapping a nav item: smooth-scroll to section, then close the drawer
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var targetId = link.getAttribute("href");
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        closeDrawer();
        window.setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 250);
      } else {
        closeDrawer();
      }
    });
  });

  // Escape key closes whichever panel is open
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (state.chatOpen) closeChat();
      else if (state.drawerOpen) closeDrawer();
    }
  });

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
