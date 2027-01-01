/* 公式LINEのURLは、この1か所だけを書き換えます。
   空欄のあいだは、既存の予約ページや別サイトへ移動しません。
   例: const LINE_URL = "https://lin.ee/xxxxxxxx"; */
const LINE_URL = "https://lin.ee/t2VftI0";

const lineLinks = document.querySelectorAll("[data-line-link]");
const pendingNote = document.getElementById("line-pending");

lineLinks.forEach((link) => {
  if (LINE_URL) {
    link.href = LINE_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return;
  }

  link.href = "#line-pending";
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (!pendingNote) {
      return;
    }
    pendingNote.hidden = false;
    pendingNote.scrollIntoView({ block: "center" });
  });
});

if (LINE_URL && pendingNote) {
  pendingNote.hidden = true;
}

const nav = document.getElementById("site-nav");
const navToggle = document.querySelector(".nav-toggle");

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", isOpen ? "false" : "true");
    if (panel) {
      panel.hidden = isOpen;
    }
  });
});

// On narrow screens, show the fixed LINE button only if no in-page
// LINE button is sufficiently visible. Existing LINE link logic is unchanged.
const fixedLineBar = document.querySelector(".line-fixed");
const pageLineButtons = document.querySelectorAll("main [data-line-link]");
const siteHeader = document.querySelector(".site-header");
let lineBarFrame = 0;

function updateLineBar() {
  lineBarFrame = 0;
  if (!fixedLineBar) return;
  const headerBottom = siteHeader ? Math.max(0, siteHeader.getBoundingClientRect().bottom) : 0;
  const viewportBottom = window.innerHeight;
  const inlineVisible = Array.from(pageLineButtons).some((button) => {
    const rect = button.getBoundingClientRect();
    const visibleHeight = Math.min(rect.bottom, viewportBottom) - Math.max(rect.top, headerBottom);
    return rect.height > 0 && rect.width > 0 && visibleHeight >= Math.min(rect.height, 32);
  });
  fixedLineBar.classList.toggle("is-hidden", inlineVisible);
}

function scheduleLineBarUpdate() {
  if (lineBarFrame === 0) lineBarFrame = requestAnimationFrame(updateLineBar);
}

if (fixedLineBar) {
  window.addEventListener("scroll", scheduleLineBarUpdate, { passive: true });
  window.addEventListener("resize", scheduleLineBarUpdate);
  window.addEventListener("load", scheduleLineBarUpdate);
  document.addEventListener("click", scheduleLineBarUpdate);
  if ("ResizeObserver" in window) {
    const main = document.querySelector("main");
    if (main) new ResizeObserver(scheduleLineBarUpdate).observe(main);
  }
  scheduleLineBarUpdate();
}
