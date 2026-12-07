/* SP Studio : pont entre les modules (Séparation, Mastering, Platines)
   - Hors de claude.ai (GitHub Pages, PWA installée), fournit un window.claude.use('downloads') qui télécharge via un lien.
   - Dans la coque SP Studio, permet d'envoyer des pistes d'un module à l'autre. */
(function () {
  if (!window.claude) {
    window.claude = {
      __sp: true,
      use: function (name) {
        if (name !== 'downloads') return Promise.resolve(null);
        return Promise.resolve({
          save: function (o) {
            return new Promise(function (res) {
              var blob = o.data instanceof Blob ? o.data : new Blob([o.data]);
              var url = URL.createObjectURL(blob), a = document.createElement('a');
              a.href = url; a.download = o.filename || 'fichier'; a.rel = 'noopener';
              document.body.appendChild(a); a.click(); a.remove();
              setTimeout(function () { URL.revokeObjectURL(url); }, 120000);
              res({ status: 'saved' });
            });
          }
        });
      }
    };
  }
  var inShell = false;
  try { inShell = window.parent && window.parent !== window && !!window.parent.SPShell; } catch (e) { inShell = false; }
  var handlers = [], queue = [];
  window.addEventListener('message', function (e) {
    if (e.source !== window.parent) return;
    var d = e.data;
    if (d && d.sp === 'tracks') {
      if (handlers.length) handlers.forEach(function (h) { h(d.payload); });
      else queue.push(d.payload);
    }
  });
  window.SP = {
    inShell: inShell,
    send: function (to, payload) {
      if (!inShell) return false;
      var tr = (payload.tracks || []).map(function (t) { return t.data; }).filter(function (x) { return x instanceof ArrayBuffer; });
      window.parent.postMessage({ sp: 'send', to: to, payload: payload }, '*', tr);
      return true;
    },
    onTracks: function (h) { handlers.push(h); queue.splice(0).forEach(function (p) { h(p); }); }
  };
  if (inShell) window.parent.postMessage({ sp: 'ready' }, '*');
})();
