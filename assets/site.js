/* BarrierAnalysis.org: share links and the citation date in the footer.
   The menu button is handled by the "Hamburger menu toggle" script on each page. */
(function () {
  var url = window.location.href.split('#')[0];
  if (url.indexOf('http') !== 0) { url = 'https://barrieranalysis.org/'; }
  var title = document.title;
  var targets = {
    whatsapp: 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url),
    linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url),
    email: 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url)
  };
  document.querySelectorAll('[data-share]').forEach(function (el) {
    var kind = el.getAttribute('data-share');
    if (targets[kind]) { el.setAttribute('href', targets[kind]); return; }
    if (kind !== 'copy') { return; }
    el.addEventListener('click', function () {
      var label = el.textContent;
      var done = function () {
        el.textContent = 'Link copied';
        setTimeout(function () { el.textContent = label; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () {});
      } else {
        var box = document.createElement('textarea');
        box.value = url;
        box.setAttribute('readonly', '');
        box.style.position = 'absolute';
        box.style.left = '-9999px';
        document.body.appendChild(box);
        box.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(box);
      }
    });
  });

  var today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  document.querySelectorAll('[data-today]').forEach(function (el) { el.textContent = today; });
})();
