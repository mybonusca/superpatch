/* Super Patch order-account rotation (Mike 2026-12-19): each visitor is
   randomly assigned crystalchan or hinlung 50/50, stored in localStorage so
   the whole site stays consistent for that visitor. No-JS default in the
   HTML is crystalchan. Test override: ?sp_acct=hinlung or ?sp_acct=crystalchan */
(function () {
  var KEY = "sp_acct";
  var acct = null;
  try {
    var q = new URLSearchParams(location.search).get("sp_acct");
    if (q === "hinlung" || q === "crystalchan") {
      acct = q;
      localStorage.setItem(KEY, acct);
    } else {
      acct = localStorage.getItem(KEY);
      if (acct !== "hinlung" && acct !== "crystalchan") {
        acct = Math.random() < 0.5 ? "crystalchan" : "hinlung";
        localStorage.setItem(KEY, acct);
      }
    }
  } catch (e) { acct = acct || "crystalchan"; }
  if (acct !== "hinlung") return;
  var from = "crystalchan.superpatch.com", to = "hinlung.superpatch.com";
  var links = document.querySelectorAll('a[href*="' + from + '"]');
  for (var i = 0; i < links.length; i++) {
    links[i].href = links[i].href.split(from).join(to);
    if (links[i].textContent.indexOf(from) > -1)
      links[i].textContent = links[i].textContent.split(from).join(to);
  }
})();
