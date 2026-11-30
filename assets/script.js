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

// 全屏切换；浏览器拒绝或静默失败时给一条提示
(function () {
  var btn = document.getElementById('fs-toggle');
  var el = document.documentElement;
  if (!btn || !el.requestFullscreen) return;
  btn.hidden = false;

  var hint = null;
  var timer = null;

  function toast(msg) {
    if (!hint) {
      hint = document.createElement('div');
      hint.className = 'fs-hint';
      hint.setAttribute('role', 'status');
      document.body.appendChild(hint);
    }
    hint.textContent = msg;
    hint.classList.add('show');
    clearTimeout(hint.dataset.t);
    hint.dataset.t = setTimeout(function () { hint.classList.remove('show'); }, 4200);
  }

  function enter() {
    var p = el.requestFullscreen();
    if (p && p.then) {
      p.catch(function () {
        toast('这个浏览器没有开放全屏，可以在菜单里选「添加到主屏幕」，从图标打开就没有地址栏。');
      });
    }
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (!document.fullscreenElement) {
        toast('这个浏览器没有开放全屏，可以在菜单里选「添加到主屏幕」，从图标打开就没有地址栏。');
      }
    }, 900);
  }

  btn.addEventListener('click', function () {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      enter();
    }
  });

  document.addEventListener('fullscreenchange', function () {
    clearTimeout(timer);
    btn.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
  });
})();
