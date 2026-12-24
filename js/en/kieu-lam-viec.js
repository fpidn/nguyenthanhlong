/* English version of js/kieu-lam-viec.js. The code is identical; only the text differs. */
/*
 * © 2026 Nguyễn Thành Long (ga.edu.vn). Bảo lưu mọi quyền.
 * Chỉ dùng cho việc cá nhân và chia sẻ đường link.
 * Khi chưa có đồng ý của tác giả, không sao chép mã hay câu chữ để đăng lại, đổi tên nhận là của mình, bán hoặc dùng thương mại.
 * Muốn dùng lại hoặc hợp tác, vui lòng liên hệ: https://ga.edu.vn/lien-he.html
 */

(function () {
  'use strict';

  var app = document.getElementById('kt-app');
  if (!app) return;

  var introEl = document.getElementById('kt-intro');
  var quizEl = document.getElementById('kt-quiz');
  var resultEl = document.getElementById('kt-result');
  var formEl = document.getElementById('kt-quiz-form');
  var startBtn = document.getElementById('kt-start');
  var prevBtn = document.getElementById('kt-prev');
  var nextBtn = document.getElementById('kt-next');
  var copyBtn = document.getElementById('kt-copy');
  var retryBtn = document.getElementById('kt-retry');
  var progressTextEl = document.getElementById('kt-progress-text');
  var progressBarEl = document.getElementById('kt-progress-bar');
  var progressFillEl = document.getElementById('kt-progress-fill');
  var resultHeadingEl = document.getElementById('kt-result-heading');
  var barsEl = document.getElementById('kt-bars');
  var blendWrapEl = document.getElementById('kt-result-blend');
  var shortListEl = document.getElementById('kt-short-list');
  var liveEl = document.getElementById('kt-live');

  var steps = Array.prototype.slice.call(formEl.querySelectorAll('.kt-step'));
  var total = steps.length;
  if (!total) return;

  var headingSingleEl = resultHeadingEl.querySelector('[data-kt-heading-single]');
  var headingBlendEl = resultHeadingEl.querySelector('[data-kt-heading-blend]');
  var blendAEl = resultHeadingEl.querySelector('[data-kt-blend-a]');
  var blendBEl = resultHeadingEl.querySelector('[data-kt-blend-b]');
  var headingBalancedEl = resultHeadingEl.querySelector('[data-kt-heading-balanced]');
  var blendIntroEl = blendWrapEl.querySelector('[data-kt-blend-intro]');
  var balancedIntroEl = blendWrapEl.querySelector('[data-kt-balanced-intro]');

  var ORDER = ['cyborg', 'centaur', 'self'];
  var modeMeta = {};
  var barMap = {};
  var fullMap = {};
  var shortMap = {};

  ORDER.forEach(function (key) {
    var barRow = barsEl.querySelector('[data-kt-bar="' + key + '"]');
    if (barRow) {
      barMap[key] = barRow;
      modeMeta[key] = {
        name: barRow.getAttribute('data-kt-name') || key,
        fullName: barRow.getAttribute('data-kt-full-name') || key
      };
    }
    fullMap[key] = resultEl.querySelector('[data-kt-full="' + key + '"]');
    shortMap[key] = shortListEl.querySelector('[data-kt-short="' + key + '"]');
  });

  var progressPrefix = (progressTextEl && progressTextEl.getAttribute('data-prefix')) || 'Question';
  var countUnit = (barsEl && barsEl.getAttribute('data-unit')) || 'questions';
  var nextLabel = (nextBtn && nextBtn.getAttribute('data-label-next')) || 'Next';
  var doneLabel = (nextBtn && nextBtn.getAttribute('data-label-done')) || 'See result';

  var currentIndex = 0;
  var answers = new Array(total);
  var autoTimer = null;
  var copyResetTimer = null;
  var pointerActive = false;
  var pointerResetTimer = null;
  var currentCopyText = '';

  function clearAutoTimer() {
    if (autoTimer !== null) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function clearCopyResetTimer() {
    if (copyResetTimer !== null) {
      clearTimeout(copyResetTimer);
      copyResetTimer = null;
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function ensureCardInView() {
    var rect = app.getBoundingClientRect();
    if (rect.top < 12) {
      try {
        app.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start'
        });
      } catch (err) {
        app.scrollIntoView();
      }
    }
  }

  function focusElement(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (err) {
      el.focus();
    }
    ensureCardInView();
  }

  function announce(msg) {
    if (!liveEl) return;
    liveEl.textContent = '';
    setTimeout(function () {
      liveEl.textContent = msg;
    }, 30);
  }

  function renderStep(index, shouldFocus) {
    currentIndex = index;

    for (var i = 0; i < total; i++) {
      steps[i].hidden = i !== index;
    }

    var checked = steps[index].querySelector('input[type="radio"]:checked');
    answers[index] = checked ? checked.value : null;

    var stepNum = index + 1;
    progressTextEl.textContent = progressPrefix + ' ' + stepNum + '/' + total;
    progressBarEl.setAttribute('aria-valuemax', String(total));
    progressBarEl.setAttribute('aria-valuenow', String(stepNum));
    progressFillEl.style.width = ((stepNum / total) * 100) + '%';

    prevBtn.disabled = index === 0;
    nextBtn.disabled = !answers[index];
    nextBtn.textContent = index === total - 1 ? doneLabel : nextLabel;

    if (shouldFocus) {
      focusElement(steps[index].querySelector('legend'));
    }
  }

  function goPrev() {
    clearAutoTimer();
    if (currentIndex > 0) {
      renderStep(currentIndex - 1, true);
    }
  }

  function goNext() {
    clearAutoTimer();
    if (!answers[currentIndex]) return;
    if (currentIndex < total - 1) {
      renderStep(currentIndex + 1, true);
    } else {
      showResult();
    }
  }

  function scheduleAutoAdvance(fromIndex) {
    clearAutoTimer();
    autoTimer = setTimeout(function () {
      autoTimer = null;
      if (!quizEl.hidden && currentIndex === fromIndex && answers[currentIndex]) {
        goNext();
      }
    }, 250);
  }

  function formatTemplate(tpl, map) {
    return tpl.replace(/\{(\w+)\}/g, function (_, key) {
      return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : '';
    });
  }

  function resetCopyButton() {
    clearCopyResetTimer();
    if (!copyBtn) return;
    copyBtn.textContent = copyBtn.getAttribute('data-label-default') || 'Copy result';
    copyBtn.classList.remove('is-copied');
  }

  function showResult() {
    clearAutoTimer();
    resetCopyButton();

    var counts = { cyborg: 0, centaur: 0, self: 0 };
    for (var i = 0; i < total; i++) {
      var val = answers[i];
      if (Object.prototype.hasOwnProperty.call(counts, val)) {
        counts[val] += 1;
      }
    }

    var ranked = ORDER.slice().sort(function (a, b) {
      if (counts[b] !== counts[a]) return counts[b] - counts[a];
      return ORDER.indexOf(a) - ORDER.indexOf(b);
    });

    var first = ranked[0];
    var second = ranked[1];
    var third = ranked[2];
    var c1 = counts[first];
    var c2 = counts[second];
    var c3 = counts[third];

    var kind;
    if (c1 === 3 && c2 === 3 && c3 === 2) {
      kind = 'balanced';
    } else if (c1 === c2 || (c1 - c2) === 1) {
      kind = 'blend';
    } else {
      kind = 'single';
    }

    headingSingleEl.hidden = true;
    headingBlendEl.hidden = true;
    headingBalancedEl.hidden = true;

    if (kind === 'single') {
      headingSingleEl.textContent = modeMeta[first].fullName;
      headingSingleEl.hidden = false;
    } else if (kind === 'blend') {
      blendAEl.textContent = modeMeta[first].name;
      blendBEl.textContent = modeMeta[second].name;
      headingBlendEl.hidden = false;
    } else {
      headingBalancedEl.hidden = false;
    }

    ranked.forEach(function (key) {
      var row = barMap[key];
      if (!row) return;
      var count = counts[key];
      var countEl = row.querySelector('[data-kt-bar-count]');
      var fillEl = row.querySelector('.kt-bar-fill');
      var isTop = kind === 'single' ? key === first : (key === first || key === second);

      if (countEl) {
        countEl.textContent = count + '/' + total + ' ' + countUnit;
      }
      if (fillEl) {
        fillEl.style.width = ((count / total) * 100) + '%';
      }
      row.classList.toggle('is-top', isTop);
      barsEl.appendChild(row);
    });

    ORDER.forEach(function (key) {
      if (fullMap[key]) fullMap[key].hidden = true;
      if (shortMap[key]) shortMap[key].hidden = true;
    });
    blendWrapEl.hidden = true;
    blendIntroEl.hidden = true;
    balancedIntroEl.hidden = true;

    if (kind === 'single') {
      if (fullMap[first]) fullMap[first].hidden = false;
    } else if (kind === 'blend') {
      blendWrapEl.hidden = false;
      blendIntroEl.hidden = false;
      [first, second].forEach(function (key) {
        if (shortMap[key]) {
          shortMap[key].hidden = false;
          shortListEl.appendChild(shortMap[key]);
        }
      });
    } else {
      blendWrapEl.hidden = false;
      balancedIntroEl.hidden = false;
      ranked.forEach(function (key) {
        if (shortMap[key]) {
          shortMap[key].hidden = false;
          shortListEl.appendChild(shortMap[key]);
        }
      });
    }

    var shareUrl = (copyBtn && copyBtn.getAttribute('data-url')) || '';
    if (kind === 'single') {
      currentCopyText = formatTemplate(copyBtn.getAttribute('data-tpl-single') || '', {
        a: modeMeta[first].name,
        score: c1 + '/' + total + ' ' + countUnit,
        url: shareUrl
      });
    } else if (kind === 'blend') {
      currentCopyText = formatTemplate(copyBtn.getAttribute('data-tpl-blend') || '', {
        a: modeMeta[first].name,
        b: modeMeta[second].name,
        score: c1 + '/' + total + ' and ' + c2 + '/' + total + ' ' + countUnit,
        url: shareUrl
      });
    } else {
      currentCopyText = formatTemplate(copyBtn.getAttribute('data-tpl-balanced') || '', {
        score: c1 + ', ' + c2 + ' and ' + c3 + ' ' + countUnit,
        url: shareUrl
      });
    }

    quizEl.hidden = true;
    resultEl.hidden = false;
    focusElement(resultHeadingEl);
  }

  function copyFallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'sr-only';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function showCopiedFeedback() {
    clearCopyResetTimer();
    copyBtn.textContent = copyBtn.getAttribute('data-label-copied') || 'Copied';
    copyBtn.classList.add('is-copied');
    announce(copyBtn.getAttribute('data-live-copied') || 'Copied');
    copyResetTimer = setTimeout(resetCopyButton, 2200);
  }

  function handleCopy() {
    if (!currentCopyText) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentCopyText).then(showCopiedFeedback, function () {
        if (copyFallback(currentCopyText)) showCopiedFeedback();
      });
    } else if (copyFallback(currentCopyText)) {
      showCopiedFeedback();
    }
  }

  function resetQuiz() {
    clearAutoTimer();
    resetCopyButton();
    answers = new Array(total);

    var radios = formEl.querySelectorAll('input[type="radio"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].checked = false;
    }

    resultEl.hidden = true;
    introEl.hidden = true;
    quizEl.hidden = false;
    renderStep(0, true);
  }

  startBtn.addEventListener('click', function () {
    introEl.hidden = true;
    quizEl.hidden = false;
    renderStep(0, true);
  });

  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    if (answers[currentIndex]) {
      goNext();
    }
  });

  if (window.PointerEvent) {
    quizEl.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.kt-option')) {
        pointerActive = true;
        clearTimeout(pointerResetTimer);
      }
    });
    quizEl.addEventListener('pointerup', function () {
      if (pointerActive) {
        clearTimeout(pointerResetTimer);
        pointerResetTimer = setTimeout(function () {
          pointerActive = false;
        }, 600);
      }
    });
    quizEl.addEventListener('pointercancel', function () {
      pointerActive = false;
      clearTimeout(pointerResetTimer);
    });
  } else {
    quizEl.addEventListener('mousedown', function (e) {
      if (e.target.closest('.kt-option')) {
        pointerActive = true;
        clearTimeout(pointerResetTimer);
        pointerResetTimer = setTimeout(function () {
          pointerActive = false;
        }, 600);
      }
    });
  }

  quizEl.addEventListener('keydown', function (e) {
    pointerActive = false;
    clearTimeout(pointerResetTimer);
    clearAutoTimer();
    if (e.key === 'Enter' && e.target && e.target.type === 'radio' && answers[currentIndex]) {
      e.preventDefault();
      goNext();
    }
  });

  formEl.addEventListener('change', function (e) {
    var target = e.target;
    if (!target || target.type !== 'radio') return;
    var stepEl = target.closest('.kt-step');
    var idx = steps.indexOf(stepEl);
    if (idx === -1) return;
    answers[idx] = target.value;
    if (idx === currentIndex) {
      nextBtn.disabled = false;
    }
  });

  formEl.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || target.type !== 'radio') return;
    if (!pointerActive) return;

    pointerActive = false;
    clearTimeout(pointerResetTimer);

    var stepEl = target.closest('.kt-step');
    var idx = steps.indexOf(stepEl);
    if (idx === -1 || idx !== currentIndex) return;

    answers[idx] = target.value;
    nextBtn.disabled = false;
    scheduleAutoAdvance(idx);
  });

  copyBtn.addEventListener('click', handleCopy);
  retryBtn.addEventListener('click', resetQuiz);
})();
