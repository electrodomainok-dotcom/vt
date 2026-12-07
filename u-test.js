/* VYBRA TV — PRUEBA DE DIAGNOSTICO (sin el mod original) */
window.__vybraPing = function (msg) {
  try {
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://kvthbonhaamxmfqmeemi.supabase.co/rest/v1/rpc/vybra_log', true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('apikey', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2dGhib25oYWFteG1mcW1lZW1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MTQ3MzIsImV4cCI6MjExMjE5MDczMn0.KG6LqYx2YyLzoscX0pWrCy4I9Roi2UpaLVE_jmBF2PE');
    xhr.setRequestHeader('Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2dGhib25oYWFteG1mcW1lZW1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MTQ3MzIsImV4cCI6MjExMjE5MDczMn0.KG6LqYx2YyLzoscX0pWrCy4I9Roi2UpaLVE_jmBF2PE');
    xhr.send(JSON.stringify({ p_mensaje: String(msg).slice(0, 480) }));
  } catch (e) {}
};
window.__vybraPing('TEST_script_inicio href=' + String(window.location && window.location.href).slice(0, 120));
(function () {
  var intentos = 0;
  var timer = setInterval(function () {
    intentos++;
    if (document.body) {
      clearInterval(timer);
      var d = document.createElement('div');
      d.setAttribute('style', 'position:fixed;inset:0;z-index:2147483647;background:#2e0a52;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Arial;font-size:44px;text-align:center;padding:30px;');
      d.textContent = 'VYBRA TV — PRUEBA OK: el script SI se ejecuta en esta TV';
      document.body.appendChild(d);
      window.__vybraPing('TEST_puerta_visible intento=' + intentos);
    } else if (intentos > 80) {
      clearInterval(timer);
      window.__vybraPing('TEST_sin_body');
    }
  }, 250);
})();
