// Play the braid animation only for visitors who haven't asked for reduced motion.
// Without JavaScript, or with reduced motion, the still poster frame (a full braid) shows.
(function () {
  var video = document.querySelector('.hero-braid video');
  if (!video) return;
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  function apply() {
    if (mq.matches) {
      video.pause();
      video.removeAttribute('autoplay');
    } else {
      video.muted = true;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  }
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
})();
