// Click a thumbnail (class "zoomable-media") to see it large; click or Esc to close.
(function () {
  var modal = document.createElement('div');
  modal.className = 'media-modal';
  document.body.appendChild(modal);

  function close() {
    modal.classList.remove('open');
    modal.innerHTML = '';
  }

  document.querySelectorAll('.zoomable-media').forEach(function (el) {
    el.addEventListener('click', function () {
      var src = el.getAttribute('data-media-src') || el.getAttribute('src');
      var big;
      if (el.tagName === 'VIDEO') {
        big = document.createElement('video');
        big.autoplay = true;
        big.loop = true;
        big.muted = true;
        big.controls = true;
        big.playsInline = true;
      } else {
        big = document.createElement('img');
        big.alt = el.getAttribute('alt') || '';
      }
      big.src = src;
      modal.appendChild(big);
      modal.classList.add('open');
    });
  });

  modal.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
