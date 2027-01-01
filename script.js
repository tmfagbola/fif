(function () {
  var data = window.SITE;
  var el = function (id) { return document.getElementById(id); };

  // Theme toggle
  el("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
  el("year").textContent = new Date().getFullYear();

  // DOM helpers. Only textContent is used, so data can never inject HTML.
  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function link(text, href, cls) {
    var a = h("a", cls, text);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  // Link buttons (hero and contact)
  ["hero-links", "contact-links"].forEach(function (id) {
    data.links.forEach(function (l) {
      el(id).appendChild(link(l.label, l.href, l.primary ? "btn" : "btn ghost"));
    });
  });

  // Cards (interests, skills)
  function cards(id, items) {
    items.forEach(function (i) {
      var c = h("div", "card");
      c.appendChild(h("h4", null, i.title));
      c.appendChild(h("p", null, i.text));
      el(id).appendChild(c);
    });
  }
  cards("interests", data.interests);
  cards("skills-list", data.skills);

  // Dated entries (experience, education, awards, ...)
  function entries(id, items) {
    items.forEach(function (e) {
      var row = h("div", "entry");
      row.appendChild(h("div", "entry-date", e.date));
      var body = h("div");
      var t = h("div", "entry-title");
      if (e.href) t.appendChild(link(e.title, e.href)); else t.textContent = e.title;
      body.appendChild(t);
      if (e.org) body.appendChild(h("div", "entry-org", e.org));
      if (e.points) {
        var ul = h("ul");
        e.points.forEach(function (p) { ul.appendChild(h("li", null, p)); });
        body.appendChild(ul);
      }
      if (e.more) {
        var d = h("details", "more");
        d.appendChild(h("summary", null, "Supervised projects"));
        var ul2 = h("ul");
        e.more.forEach(function (p) { ul2.appendChild(h("li", null, p)); });
        d.appendChild(ul2);
        body.appendChild(d);
      }
      row.appendChild(body);
      el(id).appendChild(row);
    });
  }
  entries("news-list", data.news);
  entries("writing-list", data.writing);
  entries("modules", data.modules);
  entries("outreach-list", data.outreach);
  entries("experience-list", data.experience);
  entries("education-list", data.education);
  entries("talks", data.talks);
  entries("awards", data.awards);
  entries("certs", data.certs);
  entries("memberships", data.memberships);

  // Research and teaching extras
  var phd = el("phd");
  phd.appendChild(h("h4", null, data.phd.title));
  phd.appendChild(h("p", null, data.phd.text));
  data.supervised.forEach(function (t) { el("supervised").appendChild(h("li", null, t)); });
  data.approach.forEach(function (t) { el("approach").appendChild(h("li", null, t)); });
  data.teachingStats.forEach(function (s) {
    var d = h("div", "stat");
    d.appendChild(h("b", null, s.value));
    d.appendChild(h("span", null, s.label));
    el("teaching-stats").appendChild(d);
  });
  if (data.leisure && data.leisure.length) {
    el("leisure-wrap").hidden = false;
    data.leisure.forEach(function (t) { el("leisure").appendChild(h("li", null, t)); });
  }

  // Publications: manual list in data.js plus entries found by scripts/sync-publications.mjs
  function key(p) {
    return p.doi ? p.doi.toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "")
                 : p.title.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  var gen = window.SITE_GENERATED || { publications: [] };
  var seen = {};
  var allPubs = data.publications.concat(gen.publications).filter(function (p) {
    var k = key(p);
    if (seen[k]) return false;
    seen[k] = true;
    return true;
  });
  if (gen.generatedAt) {
    el("pub-source").textContent = "Additional entries synced from " + gen.sources.join(" and ") +
      " on " + gen.generatedAt.slice(0, 10) + ".";
  }

  function isMe(a) { return data.me.indexOf(a) !== -1; }
  function renderPubs() {
    var q = el("search").value.trim().toLowerCase();
    var type = el("venue").value;
    var list = allPubs.filter(function (p) {
      if (type && p.type !== type) return false;
      var hay = (p.title + " " + p.authors.join(" ") + " " + p.venue + " " + p.year).toLowerCase();
      return !q || hay.indexOf(q) !== -1;
    }).sort(function (a, b) { return b.year - a.year; });

    var byYear = {};
    list.forEach(function (p) { (byYear[p.year] = byYear[p.year] || []).push(p); });

    var root = el("pub-list");
    root.textContent = "";
    Object.keys(byYear).sort(function (a, b) { return b - a; }).forEach(function (y) {
      var g = h("div", "year-group");
      var yl = h("div", "year", y);
      yl.appendChild(h("small", "muted", byYear[y].length + (byYear[y].length === 1 ? " paper" : " papers")));
      var items = h("div");
      byYear[y].forEach(function (p) {
        var d = h("div", "pub");
        d.appendChild(h("div", "pub-title", p.title));
        var au = h("div", "pub-authors");
        p.authors.forEach(function (a, i) {
          if (i) au.appendChild(document.createTextNode(", "));
          au.appendChild(isMe(a) ? h("b", null, a) : document.createTextNode(a));
        });
        if (p.authors.length) d.appendChild(au);
        var meta = h("div", "pub-meta");
        meta.appendChild(h("span", "pub-note", p.venue));
        if (p.pdf) meta.appendChild(link("PDF", p.pdf));
        if (p.code) meta.appendChild(link("Code", p.code));
        if (p.doi) meta.appendChild(link("DOI", p.doi));
        d.appendChild(meta);
        items.appendChild(d);
      });
      g.appendChild(yl);
      g.appendChild(items);
      root.appendChild(g);
    });
    el("pub-count").textContent = list.length + " of " + allPubs.length + " publications";
  }
  el("search").addEventListener("input", renderPubs);
  el("venue").addEventListener("change", renderPubs);
  renderPubs();

  // Highlight active nav link
  var links = document.querySelectorAll(".nav nav a");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach(function (s) { io.observe(s); });
})();
