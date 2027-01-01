// Shows a small visit count in the footer. Each browser is counted once a day.
// The number is kept by a small Cloudflare Worker. If it cannot be reached, the line stays hidden.
(function () {
  var address = 'https://chyekee-count.chyekee.workers.dev/';
  var line = document.querySelector('.visits');
  if (!address || !line || window.goingToChinese) return;

  var today = new Date().toDateString();
  var add = false;
  try { add = localStorage.getItem('counted') !== today; } catch (e) {}

  fetch(address, { method: add ? 'POST' : 'GET' }).then(function (reply) {
    if (!reply.ok) throw new Error(reply.status);
    return reply.json();
  }).then(function (data) {
    if (add) try { localStorage.setItem('counted', today); } catch (e) {}
    if (!(data.visits > 0)) return;
    line.querySelector('strong').textContent = data.visits.toLocaleString('en-SG');
    line.hidden = false;
  }).catch(function () {});
})();
