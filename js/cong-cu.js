// Nút chép câu lệnh cho trang công cụ.
(function () {
  var buttons = document.querySelectorAll('[data-copy-target]');
  if (!buttons.length) return;

  function laTrangTiengAnh() {
    return (document.documentElement.lang || '').trim().toLowerCase().split('-')[0] === 'en';
  }

  var live = document.getElementById('copy-status');
  if (!live) {
    live = document.createElement('div');
    live.id = 'copy-status';
    live.className = 'sr-only';
    live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);
  }

  function announce(msg) {
    live.textContent = '';
    window.setTimeout(function () {
      live.textContent = msg;
    }, 20);
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.left = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function markCopied(btn) {
    if (!btn.dataset.originalLabel) {
      btn.dataset.originalLabel = btn.textContent;
    }
    if (btn._copyTimer) {
      window.clearTimeout(btn._copyTimer);
    }
    btn.textContent = laTrangTiengAnh() ? 'Copied' : 'Đã chép';
    btn.classList.add('is-copied');
    announce(laTrangTiengAnh() ? 'Prompt copied.' : 'Đã chép câu lệnh.');
    btn._copyTimer = window.setTimeout(function () {
      btn.textContent = btn.dataset.originalLabel;
      btn.classList.remove('is-copied');
      btn._copyTimer = null;
    }, 2000);
  }

  function selectText(el) {
    if (!window.getSelection || !document.createRange) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function handleFailure(el) {
    selectText(el);
    announce(
      laTrangTiengAnh()
        ? 'Could not copy automatically. The prompt is selected so you can copy it manually.'
        : 'Không chép được tự động, câu lệnh đã được bôi đen để bạn chép thủ công.'
    );
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selector = btn.getAttribute('data-copy-target');
      var target = selector ? document.querySelector(selector) : null;
      if (!target) return;
      var text = target.textContent.trim();

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(function () {
          markCopied(btn);
        }, function () {
          if (fallbackCopy(text)) markCopied(btn);
          else handleFailure(target);
        });
      } else {
        if (fallbackCopy(text)) markCopied(btn);
        else handleFailure(target);
      }
    });
  });
})();
