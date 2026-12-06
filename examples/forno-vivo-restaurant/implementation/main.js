/* Forno Vivo. Three jobs, each tied to a fact about the business:
   1. The dateline is real. A bakery paper that lies about the date is nothing.
   2. The day band and hours table know what day and hour it is.
   3. The bread order form validates like the counter does: name, number, bread.
*/

(function () {
  "use strict";

  var now = new Date();

  /* 1. Dateline and footer year */
  var dateline = document.querySelectorAll("[data-dateline]");
  var dateText = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  dateline.forEach(function (el) { el.textContent = dateText; });

  var year = document.querySelector("[data-year]");
  if (year) { year.textContent = String(now.getFullYear()); }

  /* 2a. Mark the current stretch of the day */
  var hour = now.getHours();
  document.querySelectorAll(".daylist li[data-from]").forEach(function (li) {
    var from = parseInt(li.getAttribute("data-from"), 10);
    var to = parseInt(li.getAttribute("data-to"), 10);
    if (hour >= from && hour < to) { li.classList.add("is-now"); }
  });

  /* 2b. Bold today in the hours table (closed Mondays: data-day 1) */
  var todayRow = document.querySelector('.hours tr[data-day="' + now.getDay() + '"]');
  if (todayRow) { todayRow.classList.add("today"); }

  /* Mobile navigation: a list, opened with a labeled button */
  var nav = document.querySelector("[data-nav]");
  var toggle = document.querySelector("[data-nav-toggle]");
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Print button on the menu page */
  var printBtn = document.querySelector("[data-print]");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* 3. Bread order form: full state set, including failure */
  var form = document.querySelector("[data-preorder]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstBad = null;

      form.querySelectorAll("[data-field]").forEach(function (field) {
        var input = field.querySelector("input, select");
        var bad = false;
        if (!input.value.trim()) { bad = true; }
        if (input.type === "tel") {
          var digits = input.value.replace(/\D/g, "");
          if (digits.length < 10) { bad = true; }
        }
        field.classList.toggle("invalid", bad);
        if (bad && !firstBad) { firstBad = input; }
      });

      if (firstBad) {
        firstBad.focus();
        return;
      }

      var name = form.querySelector("#po-name").value.trim().split(" ")[0];
      var loaf = form.querySelector("#po-loaf").value.split(",")[0];
      var qty = form.querySelector("#po-qty").value;

      var success = document.createElement("div");
      success.className = "form-success";
      success.setAttribute("role", "status");
      success.innerHTML =
        "<h3>Order noted, " + name + ".</h3>" +
        "<p>We will call on Friday to confirm: " + qty + " x " + loaf +
        ", held at the counter until noon on Saturday. If we cannot reach you, " +
        "the bread goes back on the shelf at noon.</p>";
      form.replaceWith(success);
      success.setAttribute("tabindex", "-1");
      success.focus();
    });

    /* Clear the error as soon as the field is fixed */
    form.querySelectorAll("input, select").forEach(function (input) {
      input.addEventListener("input", function () {
        input.closest("[data-field]").classList.remove("invalid");
      });
    });
  }
})();
