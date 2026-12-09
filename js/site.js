// She & Success Foundation – small helper script (menu, dropdown, forms).
(function () {
  // Highlight the current page in the menus
  var here = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  document.querySelectorAll(".navbar1_component a[href], .footer1_component a[href]").forEach(function (a) {
    var h = a.getAttribute("href");
    if (h === here || (h === "/" && here === "/")) a.classList.add("w--current");
  });

  // Mobile menu (hamburger)
  var nav = document.querySelector(".w-nav");
  if (nav) {
    var btn = nav.querySelector(".w-nav-button");
    var menu = nav.querySelector(".w-nav-menu");
    if (btn && menu) {
      btn.setAttribute("role", "button");
      btn.setAttribute("tabindex", "0");
      btn.setAttribute("aria-label", "Menu");
      btn.setAttribute("aria-expanded", "false");
      var toggle = function () {
        var open = btn.classList.toggle("w--open");
        if (open) menu.setAttribute("data-nav-menu-open", ""); else menu.removeAttribute("data-nav-menu-open");
        menu.querySelectorAll(".w-nav-link").forEach(function (l) { l.classList.toggle("w--nav-link-open", open); });
        menu.querySelectorAll(".w-dropdown").forEach(function (d) {
          d.classList.toggle("w--nav-dropdown-open", open);
          var t = d.querySelector(".w-dropdown-toggle"), l = d.querySelector(".w-dropdown-list");
          if (t) t.classList.toggle("w--nav-dropdown-toggle-open", open);
          if (l) l.classList.toggle("w--nav-dropdown-list-open", open);
        });
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      btn.addEventListener("click", toggle);
      btn.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      window.addEventListener("resize", function () {
        if (window.innerWidth > 991 && btn.classList.contains("w--open")) toggle();
      });
    }
  }

  // Dropdown ("Community")
  document.querySelectorAll(".w-dropdown").forEach(function (dd) {
    var t = dd.querySelector(".w-dropdown-toggle"), list = dd.querySelector(".w-dropdown-list");
    if (!t || !list) return;
    t.setAttribute("tabindex", "0"); t.setAttribute("role", "button"); t.setAttribute("aria-haspopup", "true");
    var set = function (open) { t.classList.toggle("w--open", open); list.classList.toggle("w--open", open); t.setAttribute("aria-expanded", open ? "true" : "false"); };
    var hoverable = window.matchMedia("(hover: hover) and (min-width: 992px)");
    dd.addEventListener("mouseenter", function () { if (hoverable.matches) set(true); });
    dd.addEventListener("mouseleave", function () { if (hoverable.matches) set(false); });
    t.addEventListener("click", function () { set(!list.classList.contains("w--open")); });
    t.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(!list.classList.contains("w--open")); } });
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) set(false); });
  });

  // Sign-up forms
  document.querySelectorAll(".w-form form").forEach(function (form) {
    var wrap = form.closest(".w-form");
    var done = wrap.querySelector(".w-form-done"), fail = wrap.querySelector(".w-form-fail");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var endpoint = (window.SITE_CONFIG || {}).formEndpoint;
      var btn = form.querySelector('[type="submit"]'), label = btn && btn.value;
      if (btn) btn.value = btn.getAttribute("data-wait") || "Please wait...";
      var data = new FormData(form);
      data.append("form", form.getAttribute("data-name") || "Form");
      data.append("page", location.pathname);
      var finish = function (ok) {
        if (btn) btn.value = label;
        if (ok) { form.style.display = "none"; if (done) done.style.display = "block"; if (fail) fail.style.display = "none"; }
        else if (fail) fail.style.display = "block";
      };
      if (!endpoint) { finish(false); return; }
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { finish(r.ok); })
        .catch(function () { finish(false); });
    });
  });
})();
