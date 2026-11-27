/* Offer pages (prelaunch, launch, regular, flash sales).
   Each page sets window.OFFER = { deadline, checkout_monthly, checkout_yearly, after_close }.
   - Countdowns fill every [data-countdown]
   - [data-checkout="monthly|yearly"] buttons get the checkout links
   - After the deadline the page switches to its "closed" view ([data-closed])
   Preview the closed view by adding ?closed=1 to the address. */
(function () {
  var O = window.OFFER || {};
  var end = O.deadline ? Date.parse(O.deadline) : null;
  var forceClosed = new URLSearchParams(location.search).get("closed") === "1";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isClosed() { return forceClosed || (end !== null && Date.now() > end); }

  function setClosed() {
    document.body.classList.add("closed");
    document.querySelectorAll("[data-after-close]").forEach(function (a) { if (O.after_close) a.href = O.after_close; });
  }

  function countdowns() {
    var boxes = [];
    document.querySelectorAll("[data-countdown]").forEach(function (el) {
      el.innerHTML = ["Days", "Hours", "Min", "Sec"].map(function (l) {
        return '<span class="cd-box"><b data-u="' + l + '">00</b><small>' + l + "</small></span>";
      }).join("");
      var parts = {};
      el.querySelectorAll("b").forEach(function (b) { parts[b.getAttribute("data-u")] = b; });
      boxes.push(parts);
    });
    if (!end || !boxes.length) return;
    (function tick() {
      var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      boxes.forEach(function (p) {
        p.Days.textContent = pad(Math.floor(s / 86400));
        p.Hours.textContent = pad(Math.floor((s % 86400) / 3600));
        p.Min.textContent = pad(Math.floor((s % 3600) / 60));
        p.Sec.textContent = pad(s % 60);
      });
      if (s > 0) setTimeout(tick, 1000); else setClosed();
    })();
  }

  function checkout() {
    document.querySelectorAll("[data-checkout]").forEach(function (a) {
      var url = O["checkout_" + a.getAttribute("data-checkout")];
      if (url) a.href = url;
      else {
        a.href = "#";
        a.setAttribute("data-missing", "");
        a.addEventListener("click", function (e) { e.preventDefault(); });
      }
    });
  }

  function init() {
    checkout();
    if (isClosed()) setClosed(); else countdowns();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
