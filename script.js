(function () {
  var data = window.SITE;
  var el = function (id) { return document.getElementById(id); };

  // ---------- helpers (textContent only, so data can never inject HTML) ----------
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
  var ICONS = {
    shield: "M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z",
    search: "M11 4a7 7 0 1 0 4.4 12.4l4.3 4.3 1.4-1.4-4.3-4.3A7 7 0 0 0 11 4zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z",
    network: "M12 3a2.5 2.5 0 0 1 1 4.8V11h5a2 2 0 0 1 2 2v3.2a2.5 2.5 0 1 1-2 0V13h-5v3.2a2.5 2.5 0 1 1-2 0V13H6v3.2a2.5 2.5 0 1 1-2 0V13a2 2 0 0 1 2-2h5V7.8A2.5 2.5 0 0 1 12 3z"
  };
  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "22"); s.setAttribute("height", "22");
    s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", ICONS[name] || ICONS.shield); p.setAttribute("fill", "currentColor");
    s.appendChild(p);
    var wrap = h("div", "icon"); wrap.appendChild(s);
    return wrap;
  }
  function list(items, cls) {
    var ul = h("ul", cls);
    items.forEach(function (t) { ul.appendChild(h("li", null, t)); });
    return ul;
  }

  // ---------- theme + menu ----------
  el("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
  var nav = el("site-nav"), menuBtn = el("menu-toggle");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  el("year").textContent = new Date().getFullYear();

  // ---------- publications (manual + synced, de-duplicated) ----------
  function pubKey(p) {
    return p.doi ? p.doi.toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "")
                 : p.title.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  var gen = window.SITE_GENERATED || { publications: [] };
  var seen = {};
  var allPubs = data.publications.concat(gen.publications).filter(function (p) {
    var k = pubKey(p);
    if (seen[k]) return false;
    return (seen[k] = true);
  }).sort(function (a, b) { return b.year - a.year; });
  function isMe(a) { return data.me.indexOf(a) !== -1; }

  // ---------- home ----------
  // Small stroke icons for the profile link buttons
  var LINK_ICONS = {
    mail: "M3 6h18v12H3z M3 7l9 6 9-6",
    scholar: "M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5",
    orcid: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9 10v7 M9 7v.01 M13 10v7h1.5a3.5 3.5 0 0 0 0-7z",
    github: "M9 19c-4 1.5-4-2-6-2.5 M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
    medium: "M7 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M16 7.5c1.4 0 2.5 2 2.5 4.5s-1.1 4.5-2.5 4.5-2.5-2-2.5-4.5 1.1-4.5 2.5-4.5z M21.5 8v8",
    linkedin: "M4 4h16v16H4z M8 10v6 M8 7.5v.01 M12 16v-6 M12 13a2.5 2.5 0 0 1 5 0v3",
    thm: "M4 5h16v14H4z M7 10l3 2-3 2 M12 15h5"
  };
  function iconLink(l) {
    var a = link("", l.href, l.primary ? "btn btn-sm" : "btn btn-sm ghost");
    if (LINK_ICONS[l.icon]) {
      var ns = "http://www.w3.org/2000/svg";
      var s = document.createElementNS(ns, "svg");
      s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "14"); s.setAttribute("height", "14");
      s.setAttribute("aria-hidden", "true");
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", LINK_ICONS[l.icon]);
      p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor");
      p.setAttribute("stroke-width", "2"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
      s.appendChild(p);
      a.appendChild(s);
    }
    a.appendChild(document.createTextNode(l.label));
    return a;
  }
  data.links.forEach(function (l) {
    el("hero-links").appendChild(iconLink(l));
    el("contact-links").appendChild(iconLink(l));
  });

  var firstTeachingYear = 2011;
  var stats = [
    { value: (new Date().getFullYear() - firstTeachingYear) + "+", label: "years teaching computing" },
    { value: String(allPubs.length), label: "publications" },
    { value: String(data.writing.length) + "+", label: "articles on Medium" },
    { value: String(data.awards.length), label: "honours, awards and grants" },
    { value: String(data.certs.length), label: "certifications and fellowships" }
  ];
  function statBand(id, items) {
    items.forEach(function (s) {
      var d = h("div", "stat");
      d.appendChild(h("b", null, s.value));
      d.appendChild(h("span", null, s.label));
      el(id).appendChild(d);
    });
  }
  statBand("stats", stats);
  statBand("teaching-stats", data.teachingStats);

  var iconNames = ["shield", "search", "search", "network"];
  function interestCards(id) {
    data.interests.forEach(function (i, n) {
      var c = h("div", "card");
      c.appendChild(icon(iconNames[n % iconNames.length]));
      c.appendChild(h("h3", null, i.title));
      c.appendChild(h("p", null, i.text));
      el(id).appendChild(c);
    });
  }
  interestCards("home-interests");
  interestCards("interests");

  allPubs.slice(0, 4).forEach(function (p) {
    var a = p.doi ? link("", p.doi) : h("div");
    a.appendChild(h("div", "t", p.title));
    a.appendChild(h("div", "m", p.venue.split(",")[0] + " · " + p.year));
    el("home-pubs").appendChild(a);
  });
  data.writing.slice(0, 4).forEach(function (w) {
    var a = link("", w.href);
    a.appendChild(h("div", "t", w.title));
    a.appendChild(h("div", "m", w.org + " · " + w.date));
    el("home-writing").appendChild(a);
  });
  data.news.slice(0, 6).forEach(function (n) {
    var d = h("div");
    d.appendChild(h("b", null, n.date));
    d.appendChild(h("span", null, n.title));
    el("news-list").appendChild(d);
  });

  // ---------- timelines ----------
  function timeline(id, items) {
    items.forEach(function (e) {
      var row = h("div", "entry");
      row.appendChild(h("div", "entry-date", e.date));
      var body = h("div", "entry-body");
      var t = h("div", "entry-title");
      if (e.href) t.appendChild(link(e.title, e.href)); else t.textContent = e.title;
      body.appendChild(t);
      if (e.org) body.appendChild(h("div", "entry-org", e.org));
      if (e.points && e.points.length) body.appendChild(list(e.points));
      if (e.more) {
        var d = h("details", "more");
        d.appendChild(h("summary", null, "Show supervised projects"));
        d.appendChild(list(e.more));
        body.appendChild(d);
      }
      row.appendChild(body);
      el(id).appendChild(row);
    });
  }
  timeline("experience-list", data.experience);
  timeline("education-list", data.education);
  timeline("talks", data.talks);
  timeline("outreach-list", data.outreach);

  // ---------- hands-on practice ----------
  if (data.practice) {
    el("practice-title").textContent = data.practice.title;
    el("practice-link").href = data.practice.profile;
    statBand("practice-stats", data.practice.stats);
    data.practice.areas.forEach(function (a) {
      var c = h("div", "card");
      c.appendChild(h("h3", null, a.title));
      c.appendChild(h("p", null, a.text));
      el("practice-areas").appendChild(c);
    });
  }

  // ---------- research ----------
  el("phd").appendChild(h("h3", null, data.phd.title));
  el("phd").appendChild(h("p", null, data.phd.text));
  data.supervised.forEach(function (t) { el("supervised").appendChild(h("li", null, t)); });

  // ---------- teaching ----------
  data.modules.forEach(function (m) {
    var c = h("div", "card");
    c.appendChild(h("div", "meta", m.date));
    c.appendChild(h("h3", null, m.title));
    c.appendChild(h("div", "sub", m.org));
    if (m.points && m.points.length) c.appendChild(list(m.points));
    el("modules").appendChild(c);
  });
  data.approach.forEach(function (t) { el("approach").appendChild(h("li", null, t)); });

  // ---------- experience skills ----------
  data.skills.forEach(function (s) {
    var c = h("div", "card");
    c.appendChild(h("h3", null, s.title));
    c.appendChild(h("p", null, s.text));
    el("skills-list").appendChild(c);
  });

  // ---------- writing ----------
  data.writing.forEach(function (w) {
    var a = link("", w.href, "card");
    a.appendChild(h("div", "meta", w.org));
    a.appendChild(h("h3", null, w.title));
    var foot = h("div", "foot");
    foot.appendChild(h("span", null, w.date));
    foot.appendChild(h("span", "arrow", "Read"));
    a.appendChild(foot);
    el("writing-list").appendChild(a);
  });

  // ---------- recognition ----------
  data.awards.forEach(function (a) {
    var c = h("div", "card");
    c.appendChild(h("div", "meta", a.date));
    c.appendChild(h("h3", null, a.title));
    el("awards").appendChild(c);
  });
  function rows(id, items) {
    items.forEach(function (i) {
      var d = h("div");
      d.appendChild(h("span", null, i.title));
      d.appendChild(h("span", null, i.date));
      el(id).appendChild(d);
    });
  }
  rows("certs", data.certs);
  rows("memberships", data.memberships);

  // ---------- outreach ----------
  if (data.leisure && data.leisure.length) {
    el("leisure-wrap").hidden = false;
    data.leisure.forEach(function (t) { el("leisure").appendChild(h("li", null, t)); });
  }

  // ---------- publications page ----------
  if (gen.generatedAt) {
    el("pub-source").textContent = "Some entries synced automatically from " + gen.sources.join(" and ") +
      " on " + gen.generatedAt.slice(0, 10) + ".";
  }
  function renderPubs() {
    var q = el("search").value.trim().toLowerCase();
    var type = el("venue").value;
    var shown = allPubs.filter(function (p) {
      if (type && p.type !== type) return false;
      var hay = (p.title + " " + p.authors.join(" ") + " " + p.venue + " " + p.year).toLowerCase();
      return !q || hay.indexOf(q) !== -1;
    });
    var byYear = {};
    shown.forEach(function (p) { (byYear[p.year] = byYear[p.year] || []).push(p); });
    var root = el("pub-list");
    root.textContent = "";
    Object.keys(byYear).sort(function (a, b) { return b - a; }).forEach(function (y) {
      var g = h("div", "year-group");
      var yl = h("div", "year", y);
      yl.appendChild(h("small", null, byYear[y].length + (byYear[y].length === 1 ? " paper" : " papers")));
      var items = h("div");
      byYear[y].forEach(function (p) {
        var d = h("article", "pub");
        d.appendChild(h("div", "pub-title", p.title));
        if (p.authors.length) {
          var au = h("div", "pub-authors");
          p.authors.forEach(function (a, i) {
            if (i) au.appendChild(document.createTextNode(", "));
            au.appendChild(isMe(a) ? h("b", null, a) : document.createTextNode(a));
          });
          d.appendChild(au);
        }
        var meta = h("div", "pub-meta");
        meta.appendChild(h("span", "badge", p.type));
        meta.appendChild(h("span", "venue", p.venue));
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
    el("pub-count").textContent = "Showing " + shown.length + " of " + allPubs.length + " publications";
  }
  el("search").addEventListener("input", renderPubs);
  el("venue").addEventListener("change", renderPubs);
  renderPubs();

  // ---------- router: one page visible at a time ----------
  var pages = Array.prototype.slice.call(document.querySelectorAll("main .page"));
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var baseTitle = document.title;
  function route() {
    var id = (location.hash || "#home").slice(1);
    var target = el(id);
    if (!target || !target.classList.contains("page")) { id = "home"; target = el("home"); }
    pages.forEach(function (p) { p.hidden = p !== target; });
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var label = navLinks.filter(function (a) { return a.getAttribute("href") === "#" + id; })[0];
    document.title = id === "home" || !label ? baseTitle : label.textContent + " · Dr Funmilola I. Fagbola";
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
