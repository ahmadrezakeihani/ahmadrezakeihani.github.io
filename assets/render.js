/* ==========================================================================
   LAYOUT MACHINERY — you do not need to edit this file.

   It takes the text you wrote in the /content folder and puts it on the page.
   If you want to change words, open a file in /content instead.
   ========================================================================== */

(function () {
  "use strict";

  var page = document.body.getAttribute("data-page");
  var main = document.getElementById("main");

  /* ---- tiny helpers ------------------------------------------------- */

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Turns the text you type in /content into paragraphs. A blank line
     starts a new paragraph. Any HTML you write (links, <i>) is kept. */
  function prose(text) {
    if (!text) { return ""; }
    return String(text)
      .trim()
      .split(/\n\s*\n/)
      .map(function (block) { return "<p>" + block.trim().replace(/\n\s*/g, " ") + "</p>"; })
      .join("");
  }

  function h2(title) { return title ? "<h2>" + esc(title) + "</h2>" : ""; }

  function media(items) {
    if (!items || !items.length) { return ""; }
    return items.map(function (m) {
      if (m.youtube) {
        return '<figure><div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/' +
          esc(m.youtube) + '" title="' + esc(m.caption || "Video") +
          '" loading="lazy" allowfullscreen></iframe></div>' +
          (m.caption ? "<figcaption>" + m.caption + "</figcaption>" : "") + "</figure>";
      }
      if (m.video) {
        return '<figure><video controls preload="none"' +
          (m.poster ? ' poster="' + esc(m.poster) + '"' : "") +
          '><source src="' + esc(m.video) + '" type="video/mp4">' +
          '<a href="' + esc(m.video) + '">Download the video</a></video>' +
          (m.caption ? "<figcaption>" + m.caption + "</figcaption>" : "") + "</figure>";
      }
      if (m.image) {
        return '<figure><img src="' + esc(m.image) + '" alt="' + esc(m.alt || "") +
          '" loading="lazy">' +
          (m.caption ? "<figcaption>" + m.caption + "</figcaption>" : "") + "</figure>";
      }
      return "";
    }).join("");
  }

  function linkrow(links) {
    if (!links || !links.length) { return ""; }
    return '<ul class="linkrow">' + links.map(function (l) {
      return '<li><a href="' + esc(l.href) + '">' + l.label + "</a></li>";
    }).join("") + "</ul>";
  }

  function rows(items, limit) {
    var list = limit ? items.slice(0, limit) : items;
    return '<div class="rows">' + list.map(function (r) {
      return '<div class="row"><div class="when">' + (r.when || r.date || "") + "</div>" +
        '<div class="what">' +
        (r.title ? "<h3>" + r.title + "</h3>" : "") +
        (r.where ? '<p class="where">' + r.where + "</p>" : "") +
        (r.text ? "<p>" + r.text + "</p>" : "") +
        (r.note ? '<p class="note">' + r.note + "</p>" : "") +
        "</div></div>";
    }).join("") + "</div>";
  }

  function pubList(items) {
    return '<ol class="pubs">' + items.map(function (p, i) {
      return '<li data-n="' + (i + 1) + '">' + p + "</li>";
    }).join("") + "</ol>";
  }

  /* ---- masthead and footer ------------------------------------------ */

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (here === "") { here = "index.html"; }

  var nav = SITE.nav.map(function (item) {
    var current = item.href.toLowerCase() === here ? ' aria-current="page"' : "";
    return '<a href="' + item.href + '"' + current + ">" + item.label + "</a>";
  }).join("");

  var head = document.querySelector("[data-masthead]");
  if (head) {
    head.innerHTML = '<nav class="nav" aria-label="Main">' + nav + "</nav>";
  }

  var foot = document.querySelector("[data-footer]");
  if (foot) {
    foot.innerHTML = SITE.name + " &middot; " +
      '<a href="mailto:' + SITE.email + '">' + SITE.email + "</a>" +
      " &middot; last updated " + SITE.updated;
  }

  /* ---- pages --------------------------------------------------------- */

  var out = "";

  if (page === "home") {
    out +=
      '<div class="identity">' +
        '<img src="' + SITE.portrait + '" alt="' + esc(SITE.name) + '" width="180" height="225">' +
        "<div>" +
          '<p><span class="name">' + SITE.name + ", " + SITE.credential + "</span><br>" +
          SITE.roles.join("<br>") + "</p>" +
          '<p class="elsewhere">' + SITE.elsewhere.map(function (l) {
            return '<a href="' + esc(l.href) + '">' + l.label + "</a>";
          }).join("") + "</p>" +
        "</div>" +
      "</div>";

    out += h2("Research interests") + prose(HOME.researchInterests);
    out += h2("Recent news") + rows(NEWS, 5) +
      '<p class="more"><a href="news.html">All news</a></p>';
    out += h2("Brief bio") + prose(HOME.briefBio);
  }

  if (page === "projects") {
    out += "<h1>" + esc(PROJECTS.title) + "</h1>" +
      '<div class="lede">' + prose(PROJECTS.intro) + "</div>";

    out += PROJECTS.items.map(function (p) {
      return '<article class="project">' +
        '<p class="when">' + p.years + "</p>" +
        "<h2>" + p.title + "</h2>" +
        (p.side ? '<p class="side">' + p.side + "</p>" : "") +
        prose(p.summary) +
        media(p.media) +
        linkrow(p.links) +
        "</article>";
    }).join("");
  }

  if (page === "publications") {
    out += "<h1>" + esc(PUBLICATIONS.title) + "</h1>" +
      '<div class="lede">' + prose(PUBLICATIONS.intro) + "</div>";

    out += PUBLICATIONS.groups.map(function (g) {
      return h2(g.heading) + pubList(g.items);
    }).join("");
  }

  if (page === "news") {
    out += "<h1>" + esc(NEWS_PAGE.title) + "</h1>" +
      '<div class="lede">' + prose(NEWS_PAGE.intro) + "</div>" + rows(NEWS);
  }

  if (page === "cv") {
    out += "<h1>" + esc(CV.title) + "</h1>" +
      '<div class="lede">' + prose(CV.intro) + "</div>" +
      '<p><a class="download" href="' + esc(CV.pdf) + '">Download the full CV (PDF)</a></p>';

    out += CV.sections.map(function (s) {
      return h2(s.heading) + (s.entries ? rows(s.entries) : prose(s.text));
    }).join("");
  }

  if (page === "life") {
    out += "<h1>" + esc(LIFE.title) + "</h1>" +
      '<div class="lede">' + prose(LIFE.intro) + "</div>";

    out += '<div class="exchange">' + LIFE.exchange.map(function (x) {
      return "<div><h3>" + x.question + "</h3>" + prose(x.answer) + "</div>";
    }).join("") + "</div>";
  }

  if (page === "contact") {
    out += "<h1>" + esc(CONTACT.title) + "</h1>" +
      '<div class="lede">' + prose(CONTACT.intro) + "</div>" +
      '<ul class="contact">' + CONTACT.details.map(function (d) {
        return "<li><div>" + d.label + "</div><div>" + d.value + "</div></li>";
      }).join("") + "</ul>";
  }

  if (main) { main.innerHTML = out; }

  /* ---- click a figure to see it full size ---------------------------- */

  document.querySelectorAll("figure img").forEach(function (img) {
    img.classList.add("zoomable");
  });

  var box = null;
  function close() {
    if (box) { box.remove(); box = null; document.removeEventListener("keydown", onKey); }
  }
  function onKey(e) { if (e.key === "Escape") { close(); } }

  document.addEventListener("click", function (e) {
    var img = e.target.closest ? e.target.closest("figure img") : null;
    if (!img) { return; }
    close();
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = "<button type='button'>Close</button><img src='" +
      img.getAttribute("src") + "' alt='" + (img.getAttribute("alt") || "") + "'>";
    box.addEventListener("click", close);
    document.body.appendChild(box);
    document.addEventListener("keydown", onKey);
  });
})();
