/* Gift Guide Pop-up (Meet the Minnesota Makers)
   - Opens ~2.5 seconds after the page loads
   - Shows on every page visit (no "remember dismissal")
   - Stops showing automatically after END_DATE */
(function () {
  var DELAY_MS = 2500;
  var END_DATE = new Date(2027, 0, 1); // hidden from Jan 1, 2027 onward

  var dialog = document.getElementById('gift-guide-popup');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  if (new Date() >= END_DATE) return;

  function close() { dialog.close(); }

  dialog.querySelectorAll('[data-popup-close]').forEach(function (btn) {
    btn.addEventListener('click', close);
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) close(); // click on the dark backdrop
  });
  var cta = dialog.querySelector('.gift-popup-cta a');
  if (cta) cta.addEventListener('click', function () {
    if (typeof gtag === 'function') gtag('event', 'gift_guide_click');
    close();
  });

  setTimeout(function () {
    if (dialog.open) return;
    dialog.showModal();
    dialog.focus(); // focus the pop-up itself rather than the close button
  }, DELAY_MS);
})();
