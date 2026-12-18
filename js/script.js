// Small enhancements for the main portfolio page.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Close the mobile navigation after a visitor selects a section.
  const nav = document.querySelector("#mainNav");
  if (nav && window.bootstrap) {
    nav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          const menu = bootstrap.Collapse.getInstance(nav);
          if (menu) menu.hide();
        }
      });
    });
  }
});
