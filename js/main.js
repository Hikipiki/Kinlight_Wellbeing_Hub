/* Kinlight Wellbeing Hub - JavaScript */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  /* Past dates: the date boxes start from today */
  var now = new Date();
  var today = now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0");
  ["date", "from"].forEach(function (id) {
    if ($(id)) $(id).min = today;
  });

  /* Menu button */
  var menuBtn = $("menuBtn"), nav = $("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  var params = new URLSearchParams(location.search);

  /* Services page filter */
  var cards = $("cards");
  if (cards) {
    var q = $("q"), count = $("count"), none = $("none");
    var startCat = params.get("cat");
    if (startCat) {
      var r = document.querySelector('input[name="cat"][value="' + startCat + '"]');
      if (r) r.checked = true;
    }
    var filterServices = function () {
      var cat = document.querySelector('input[name="cat"]:checked').value;
      var words = q.value.trim().toLowerCase();
      var shown = 0;
      Array.prototype.forEach.call(cards.children, function (c) {
        var ok = (cat === "All" || c.dataset.cat === cat) && (!words || c.dataset.text.indexOf(words) !== -1);
        c.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = "Showing " + shown + (shown === 1 ? " service" : " services") + (cat !== "All" ? " in " + cat : "");
      none.hidden = shown !== 0;
      // show the message right under the search box
      var help = $("q-help");
      if (shown === 0 && words) {
        $("q-err").textContent = 'No services match "' + q.value.trim() + '".';
        help.hidden = false;
      } else {
        help.hidden = true;
      }
    };
    q.addEventListener("input", filterServices);
    // suggested words fill the search box
    document.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        q.value = b.dataset.q;
        filterServices();
        q.focus();
      });
    });
    document.querySelectorAll('input[name="cat"]').forEach(function (r) { r.addEventListener("change", filterServices); });
    filterServices();
  }

  /* Events page filter */
  var events = $("events");
  if (events) {
    var from = $("from"), late = $("late"), evcount = $("evcount"), evnone = $("evnone"), evsoon = $("evsoon");
    // the last event date, so later dates can show "coming soon"
    var lastDate = "";
    Array.prototype.forEach.call(events.children, function (c) {
      if (c.dataset.date > lastDate) lastDate = c.dataset.date;
    });
    if (params.get("late") === "1") late.checked = true;
    var filterEvents = function () {
      var cat = document.querySelector('input[name="evcat"]:checked').value;
      var shown = 0;
      Array.prototype.forEach.call(events.children, function (c) {
        var ok = (cat === "All" || c.dataset.cat === cat) && (!from.value || c.dataset.date === from.value) &&
          (!late.checked || c.dataset.late === "1");
        c.hidden = !ok;
        if (ok) shown++;
      });
      evcount.textContent = "Showing " + shown + (shown === 1 ? " event" : " events");
      var soon = from.value !== "" && from.value > lastDate;
      evsoon.hidden = !soon;
      evnone.hidden = shown !== 0 || soon;
    };
    from.addEventListener("change", filterEvents);
    late.addEventListener("change", filterEvents);
    // clear filters button
    $("evClear").addEventListener("click", function () {
      from.value = "";
      late.checked = false;
      document.querySelector('input[name="evcat"][value="All"]').checked = true;
      filterEvents();
    });
    document.querySelectorAll('input[name="evcat"]').forEach(function (r) { r.addEventListener("change", filterEvents); });
    filterEvents();
  }

  /* Show and clear error messages */
  var showErr = function (field, msg) {
    var e = $(field.id + "-err");
    field.setAttribute("aria-invalid", "true");
    if (e) { e.textContent = msg; e.hidden = false; }
  };
  var clearErr = function (field) {
    var e = $(field.id + "-err");
    field.removeAttribute("aria-invalid");
    if (e) { e.textContent = ""; e.hidden = true; }
  };
  var summary = function (box, list) {
    if (!list.length) { box.hidden = true; box.innerHTML = ""; return; }
    var html = "<h2>There " + (list.length === 1 ? "is a problem" : "are " + list.length + " problems") + "</h2><ul>";
    list.forEach(function (x) { html += '<li><a href="#' + (x[0].dataset.target || x[0].id) + '">' + x[1] + "</a></li>"; });
    box.innerHTML = html + "</ul>";
    box.hidden = false;
    box.focus();
  };
  var phoneOk = function (v) { return /^(\+44\s?7\d{3}|07\d{3})\s?\d{3}\s?\d{3}$/.test(v.replace(/\s+/g, " ").trim()); };

  /* Name check: just needs to be filled in */
  var nameMsg = function (v) {
    return v.trim() ? "" : "Enter your name";
  };

  /* Email check: one @, a real-looking domain and no spaces */
  var emailMsg = function (v) {
    v = v.trim();
    if (!v) return "Enter your email address";
    if (/\s/.test(v)) return "Email address cannot contain spaces";
    if (v.indexOf("@") === -1) return "Email address must include an @, like name@example.com";
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v) || /\.\./.test(v)) return "Enter a full email address, like name@example.com";
    return "";
  };

  /* Phone check: numbers only, UK mobile */
  var phoneMsg = function (v) {
    v = v.trim();
    if (!v) return "Enter your mobile number";
    if (/[^\d\s+]/.test(v)) return "Use numbers only, like 07700 900123";
    return phoneOk(v) ? "" : "Enter a UK mobile number with 11 digits, like 07700 900123";
  };

  /* Booking form */
  var form = $("bookForm");
  if (form) {
    var step = 1, KEY = "kwh-booking";
    var steps = [null, $("step1"), $("step2"), $("step3")];
    var back = $("back"), next = $("next"), errBox = $("errSummary");
    var prog = $("progress").children;
    var nextLabels = [null, "Next: your details", "Next: check booking", "Confirm booking"];

    // load saved answers
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
    Object.keys(saved).forEach(function (k) {
      var el = form.elements[k];
      if (!el) return;
      if (el.length && el[0] && el[0].type === "radio") {
        Array.prototype.forEach.call(el, function (r) { r.checked = r.value === saved[k]; });
      } else { el.value = saved[k]; }
    });
    // fill in the session from the Book button
    if (params.get("service")) form.elements.service.value = params.get("service");
    if (params.get("date")) form.elements.date.value = params.get("date");

    /* Calendar: only the days a session runs can be picked */
    var dateEl = form.elements.date, calDays = $("calDays");
    // sessions are only planned up to the end of January 2027
    var MAX = "2027-01-31";
    var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var iso = function (d) {
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    };
    var chosen = function () { return form.elements.service.selectedOptions[0]; };
    // the time of the session on that day, or "" if it does not run then
    var timeOn = function (o, d) {
      if (!o || !o.dataset.slots) return "";
      if (o.dataset.week && Math.ceil(d.getDate() / 7) !== Number(o.dataset.week)) return "";
      var t = "";
      o.dataset.slots.split(",").forEach(function (s) {
        var p = s.split(":");
        if (Number(p[0]) === d.getDay()) t = p[1];
      });
      return t;
    };
    var runsOn = function (value) {
      if (!value || value < today || value > MAX) return false;
      return timeOn(chosen(), new Date(value + "T12:00:00")) !== "";
    };
    var shown = new Date(); shown.setDate(1);
    var later = "";
    if (dateEl.value) { shown = new Date(dateEl.value + "T12:00:00"); shown.setDate(1); }

    var drawCal = function () {
      var o = chosen(), y = shown.getFullYear(), m = shown.getMonth();
      $("calTitle").textContent = MONTHS[m] + " " + y;
      var first = new Date(y, m, 1), gap = (first.getDay() + 6) % 7, html = "";
      for (var i = 0; i < gap; i++) html += '<span class="cal-off" aria-hidden="true"></span>';
      for (var day = 1; day <= new Date(y, m + 1, 0).getDate(); day++) {
        var d = new Date(y, m, day), v = iso(d);
        if (runsOn(v)) {
          var label = DAYS[d.getDay()] + " " + day + " " + MONTHS[m] + ", " + timeOn(o, d);
          html += '<button type="button" class="cal-day' + (v === dateEl.value ? " sel" : "") + '" data-date="' + v +
            '" aria-pressed="' + (v === dateEl.value) + '" aria-label="' + label + '">' + day + "</button>";
        } else {
          html += '<span class="cal-off" aria-hidden="true">' + day + "</span>";
        }
      }
      calDays.innerHTML = html;
      // months after the last planned month: all days stay blank
      later = iso(first) > MAX ? MONTHS[m] + " " + y : "";
      var now = new Date(); now.setDate(1);
      $("calPrev").disabled = y < now.getFullYear() || (y === now.getFullYear() && m <= now.getMonth());
      $("calNext").disabled = later !== "";
    };

    // show when the session runs, and the picked date and time
    var showWhen = function () {
      var o = chosen(), w = $("when");
      $("date-hint").hidden = later !== "";
      if (later) {
        w.textContent = "Events for " + later + " are coming soon. Please pick a date in an earlier month.";
        w.hidden = false;
      } else if (o && o.dataset.when) {
        var msg = "This session runs: " + o.dataset.when;
        if (runsOn(dateEl.value)) {
          var d = new Date(dateEl.value + "T12:00:00");
          msg += ". You picked " + DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()] + ", " + timeOn(o, d) + ".";
        }
        w.textContent = msg; w.hidden = false;
        $("date-hint").textContent = "Pick one of the highlighted dates.";
      } else {
        w.hidden = true;
        $("date-hint").textContent = "Choose a session first. Then pick one of the highlighted dates.";
      }
    };

    calDays.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-date]");
      if (!b) return;
      dateEl.value = b.dataset.date;
      clearErr(dateEl);
      save(); drawCal(); showWhen();
      calDays.querySelector('[data-date="' + dateEl.value + '"]').focus();
    });
    $("calPrev").addEventListener("click", function () { shown.setMonth(shown.getMonth() - 1); drawCal(); showWhen(); });
    $("calNext").addEventListener("click", function () { shown.setMonth(shown.getMonth() + 1); drawCal(); showWhen(); });
    form.elements.service.addEventListener("change", function () {
      if (dateEl.value && !runsOn(dateEl.value)) dateEl.value = "";
      drawCal(); showWhen(); save();
    });

    var save = function () {
      var d = {};
      ["service", "date", "people", "name", "phone", "email", "needs"].forEach(function (k) { d[k] = form.elements[k].value; });
      d.contact = form.querySelector('input[name="contact"]:checked').value;
      try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { }
      return d;
    };
    form.addEventListener("input", save);
    drawCal();
    showWhen();

    var toggleContact = function () {
      var byText = form.querySelector('input[name="contact"]:checked').value === "text";
      $("phoneWrap").hidden = !byText;
      $("emailWrap").hidden = byText;
    };
    form.querySelectorAll('input[name="contact"]').forEach(function (r) { r.addEventListener("change", toggleContact); });
    toggleContact();

    var checks = {
      service: function (el) { return el.value ? "" : "Choose a session"; },
      date: function (el) {
        if (!el.value) return "Choose a date from the calendar";
        if (el.value > MAX) return "We have not planned sessions after January yet. Pick a date up to 31 January";
        if (!runsOn(el.value)) return "This session does not run on that day. Pick one of the highlighted dates";
        return "";
      },
      name: function (el) { return nameMsg(el.value); },
      phone: function (el) { return phoneMsg(el.value); },
      email: function (el) { return emailMsg(el.value); }
    };
    // check fields
    Object.keys(checks).forEach(function (k) {
      var el = form.elements[k];
      el.addEventListener("blur", function () {
        if (!el.value) return;
        var m = checks[k](el); if (m) showErr(el, m);
      });
      el.addEventListener("input", function () {
        if (el.getAttribute("aria-invalid") === "true" && !checks[k](el)) clearErr(el);
      });
    });

    var fieldsFor = function (n) {
      if (n === 1) return ["service", "date"];
      if (n === 2) {
        var byText = form.querySelector('input[name="contact"]:checked').value === "text";
        return ["name", byText ? "phone" : "email"];
      }
      return [];
    };
    var validate = function (n) {
      var problems = [];
      fieldsFor(n).forEach(function (k) {
        var el = form.elements[k], m = checks[k](el);
        if (m) { showErr(el, m); problems.push([el, m]); } else { clearErr(el); }
      });
      summary(errBox, problems);
      return problems.length === 0;
    };

    var fmtDate = function (iso) {
      if (!iso) return "";
      var d = new Date(iso + "T12:00:00");
      return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    };
    var esc = function (s) { var t = document.createElement("span"); t.textContent = s; return t.innerHTML; };

    var show = function (n, moveFocus) {
      step = n;
      for (var i = 1; i <= 3; i++) {
        steps[i].hidden = i !== n;
        prog[i - 1].className = i < n ? "done" : (i === n ? "current" : "");
        if (i === n) prog[i - 1].setAttribute("aria-current", "step"); else prog[i - 1].removeAttribute("aria-current");
      }
      back.hidden = n === 1;
      next.textContent = nextLabels[n];
      if (n === 3) {
        var d = save();
        var rows = [["Session", d.service], ["Date", fmtDate(d.date) + ", " + timeOn(chosen(), new Date(d.date + "T12:00:00"))], ["Places", d.people], ["Name", d.name],
          [d.contact === "text" ? "Text to" : "Email to", d.contact === "text" ? d.phone : d.email]];
        if (d.needs.trim()) rows.push(["Extra help", d.needs]);
        $("summary").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
      }
      if (moveFocus) steps[n].querySelector("h2").setAttribute("tabindex", "-1"), steps[n].querySelector("h2").focus();
    };

    next.addEventListener("click", function () {
      if (step < 3) {
        if (validate(step)) show(step + 1, true);
        return;
      }
      var d = save();
      var ref = "KWH-" + Math.floor(100000 + Math.random() * 900000);
      form.hidden = true;
      $("progress").hidden = true;
      $("ref").textContent = ref;
      $("confirmText").textContent = "You are booked on " + d.service + " on " + fmtDate(d.date) + ". We have sent a confirmation by " +
        (d.contact === "text" ? "text to " + d.phone : "email to " + d.email) + " and will remind you the day before.";
      var c = $("confirm"); c.hidden = false; c.focus();
      try { sessionStorage.removeItem(KEY); } catch (e) { }
    });
    back.addEventListener("click", function () { summary(errBox, []); show(step - 1, true); });
    form.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { show(Number(b.dataset.goto), true); });
    });
    show(1, false);
  }

  /* Contact form */
  var cf = $("contactForm");
  if (cf) {
    var cchecks = [
      ["cname", nameMsg],
      ["cemail", emailMsg],
      ["cmsg", function (v) { return v.trim().length > 4 ? "" : "Write a short message so we know how to help"; }]
    ];
    cchecks.forEach(function (c) {
      var el = $(c[0]);
      el.addEventListener("blur", function () {
        if (!el.value) return;
        var m = c[1](el.value); if (m) showErr(el, m);
      });
      el.addEventListener("input", function () {
        if (el.getAttribute("aria-invalid") === "true" && !c[1](el.value)) clearErr(el);
      });
    });
    cf.addEventListener("submit", function (e) {
      e.preventDefault();
      var problems = [];
      cchecks.forEach(function (c) {
        var el = $(c[0]), m = c[1](el.value);
        if (m) { showErr(el, m); problems.push([el, m]); } else { clearErr(el); }
      });
      summary($("cErr"), problems);
      if (!problems.length) { cf.hidden = true; var d = $("cDone"); d.hidden = false; d.focus(); }
    });
  }

  /* Show more stories */
  var more = $("loadMore");
  if (more) {
    more.addEventListener("click", function () {
      var first = null;
      document.querySelectorAll("[data-more]").forEach(function (a) { if (a.hidden && !first) first = a; a.hidden = false; });
      more.hidden = true;
      if (first) { var h = first.querySelector("h3"); h.setAttribute("tabindex", "-1"); h.focus(); }
    });
  }
})();
