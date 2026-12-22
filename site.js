(function () {
  var videos = document.querySelectorAll("video[data-autoplay-muted]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  videos.forEach(function (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    if (reduceMotion) {
      video.removeAttribute("autoplay");
      video.pause();
    }
  });

  if (!("IntersectionObserver" in window) || reduceMotion) {
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          var playAttempt = video.play();
          if (playAttempt && typeof playAttempt.catch === "function") {
            playAttempt.catch(function () {});
          }
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.35 }
  );

  videos.forEach(function (video) {
    observer.observe(video);
  });
})();
