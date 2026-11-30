// Minimal lightbox: click any figure image to enlarge.
(function () {
  var lb = document.getElementById('lightbox');
  if (!lb) return;

  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('figcaption');
  var closeBtn = lb.querySelector('.lb-close');
  var lastFocus = null;

  function open(fig) {
    var img = fig.querySelector('img');
    var cap = fig.querySelector('figcaption');
    if (!img) return;

    lastFocus = document.activeElement;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    lbCap.innerHTML = cap ? cap.innerHTML.trim() : '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    (lb.querySelector('figure') || closeBtn).focus();
  }

  function close() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImg.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('figure img').forEach(function (img) {
    img.addEventListener('click', function () {
      var fig = img.closest('figure');
      if (fig) open(fig);
    });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var fig = img.closest('figure');
        if (fig) open(fig);
      }
    });
  });

  closeBtn.addEventListener('click', close);

  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.tagName === 'FIGURE') close();
  });

  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
  });
})();

// 兜底：图片加载失败时重试一次（少数手机浏览器/弱网下会漏图）
document.querySelectorAll('img[src]').forEach(function (img) {
  img.addEventListener('error', function () {
    if (img.dataset.retried) return;
    img.dataset.retried = '1';
    var src = img.getAttribute('src').split('?')[0];
    setTimeout(function () { img.src = src + '?r=' + Date.now(); }, 400);
  });
});

// 全屏切换（不支持全屏 API 的浏览器不显示按钮）
(function () {
  var btn = document.getElementById('fs-toggle');
  var el = document.documentElement;
  if (!btn || !el.requestFullscreen) return;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      el.requestFullscreen().catch(function () {});
    }
  });
  document.addEventListener('fullscreenchange', function () {
    btn.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
  });
})();
