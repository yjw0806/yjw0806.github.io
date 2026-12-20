(function () {
  try {
    var q = new URLSearchParams(window.location.search);
    var ch = (q.get('ch') || '').trim().slice(0, 80);
    var pid = (q.get('pid') || '').trim().slice(0, 80);
    if (!ch) return;
    var links = document.querySelectorAll('a[href*="workbuddy.host"]');
    for (var i = 0; i < links.length; i++) {
      try {
        var u = new URL(links[i].href, window.location.href);
        u.searchParams.set('ch', ch);
        if (pid) { u.searchParams.set('pid', pid); } else { u.searchParams.delete('pid'); }
        links[i].href = u.toString();
      } catch (e) {}
    }
  } catch (e) {}
})();
