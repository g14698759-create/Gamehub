// Gamehub — plain JavaScript, no libraries.

(function () {
  // Search: opens a web search for free games matching the description.
  var form = document.getElementById("search-form");
  var input = document.getElementById("query");
  var hint = document.getElementById("search-hint");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var description = input.value.trim();

    if (!description) {
      hint.textContent = "Type a short description of the game you want first.";
      input.focus();
      return;
    }

    hint.textContent = "Opening free games that match “" + description + "” in a new tab…";
    var query = description + " free game";
    var url = "https://www.google.com/search?q=" + encodeURIComponent(query);
    window.open(url, "_blank", "noopener");
  });

  input.addEventListener("input", function () {
    if (hint.textContent && input.value.trim()) hint.textContent = "";
  });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach(function (el) { observer.observe(el); });
})();
