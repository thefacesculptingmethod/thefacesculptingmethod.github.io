/* =====================================================================
   THE FACE SCULPTING METHOD · launch calendar
   One file controls every date and checkout link on the site.
   Every phase ends at 23:59 Istanbul time (written below in UTC, "Z").
   Times shown to visitors are in New York time.
   ===================================================================== */
window.FSM = {
  /* Moment each phase ENDS (Istanbul 23:59 = 20:59 UTC) */
  ends: {
    list:     "2026-11-29T20:59:59Z", // Build the list (LIFT)     Nov 16 → Nov 29
    waitlist: "2026-12-17T20:59:59Z", // Waitlist                  Nov 30 → Dec 17
    founding: "2026-12-31T20:59:59Z", // Pre-launch (Founding)     Dec 18 → Dec 31
    launch:   "2027-01-31T20:59:59Z"  // Launch (everyone)         Jan 1  → Jan 31
                                      // Monthly membership        from Feb 1
  },

  /* ▼ Paste each checkout link between the quotes when you have it */
  checkout: {
    founding_monthly: "", // Founding, monthly (waitlist only)
    founding_yearly:  "", // Founding, yearly  (waitlist only)
    launch_monthly:   "", // Launch, monthly
    launch_yearly:    "", // Launch, yearly
    regular_monthly:  "", // Monthly membership, 7-day free trial
    regular_yearly:   ""  // Yearly, 7-day free trial
  }
};

(function () {
  var F = window.FSM;

  function currentPhase() {
    /* Preview any phase by adding ?phase=launch (etc.) to the address */
    var q = new URLSearchParams(location.search).get("phase");
    if (q) return q;
    var t = Date.now();
    if (t <= Date.parse(F.ends.list)) return "list";
    if (t <= Date.parse(F.ends.waitlist)) return "waitlist";
    if (t <= Date.parse(F.ends.founding)) return "founding";
    if (t <= Date.parse(F.ends.launch)) return "launch";
    return "regular";
  }

  var P = currentPhase();
  F.phase = P;
  document.documentElement.setAttribute("data-phase", P);

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function startCountdown(el) {
    var end = Date.parse(el.getAttribute("data-countdown"));
    var parts = {};
    el.innerHTML = ["Days", "Hours", "Min", "Sec"].map(function (l) {
      return '<span class="cd-box"><b data-u="' + l + '">00</b><small>' + l + "</small></span>";
    }).join("");
    el.querySelectorAll("b").forEach(function (b) { parts[b.getAttribute("data-u")] = b; });
    function tick() {
      var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      parts.Days.textContent = pad(Math.floor(s / 86400));
      parts.Hours.textContent = pad(Math.floor((s % 86400) / 3600));
      parts.Min.textContent = pad(Math.floor((s % 3600) / 60));
      parts.Sec.textContent = pad(s % 60);
      if (s > 0) setTimeout(tick, 1000);
      else if (!new URLSearchParams(location.search).get("phase")) setTimeout(function () { location.reload(); }, 1500);
    }
    tick();
  }

  function apply() {
    /* Show only the blocks meant for today's phase: data-phases="launch regular" */
    document.querySelectorAll("[data-phases]").forEach(function (el) {
      if (el.getAttribute("data-phases").split(/\s+/).indexOf(P) >= 0) el.classList.add("phase-on");
      else el.parentNode && el.parentNode.removeChild(el);
    });
    /* Countdowns: data-countdown="founding" uses the end of that phase */
    document.querySelectorAll("[data-countdown]").forEach(function (el) {
      var v = el.getAttribute("data-countdown");
      if (F.ends[v]) el.setAttribute("data-countdown", F.ends[v]);
      startCountdown(el);
    });
    /* Price steps: data-step="founding|launch|regular" get past / now / next */
    var ORDER = ["list", "waitlist", "founding", "launch", "regular"], cur = ORDER.indexOf(P);
    document.querySelectorAll("[data-step]").forEach(function (el) {
      var i = ORDER.indexOf(el.getAttribute("data-step"));
      el.classList.add(i < cur ? "past" : i === cur ? "now" : "next");
    });
    /* Checkout buttons: data-checkout="launch_yearly" */
    document.querySelectorAll("[data-checkout]").forEach(function (a) {
      var url = F.checkout[a.getAttribute("data-checkout")];
      if (url) { a.href = url; }
      else { a.href = "#"; a.setAttribute("data-missing", ""); a.addEventListener("click", function (e) { e.preventDefault(); }); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
