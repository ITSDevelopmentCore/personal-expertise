(() => {
  const video = document.querySelector('[data-galaxy]');
  if (!video) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = navigator.connection?.saveData;
  let visible = true;
  const updatePlayback = () => {
    if (motion.matches || saveData || document.hidden || !visible) {
      video.pause();
    } else {
      video.play().catch(() => { /* The poster remains visible if playback is blocked. */ });
    }
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    }, { threshold: 0.05 }).observe(video);
  }
  motion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();
})();
