function explorerMetricTip(label, body, ariaLabel) {
  const safe = String(label)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;');
  const tip = String(body)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;');
  const aria = (ariaLabel || 'Define ' + label).replace(/"/g, '&quot;');
  return (
    '<span class="metric-tip"><span class="metric-tip-label">' +
    safe +
    '</span><button type="button" class="metric-tip-trigger" aria-label="' +
    aria +
    '">i</button><span class="metric-tip-body" role="tooltip">' +
    tip +
    '</span></span>'
  );
}

window.explorerMetricTip = explorerMetricTip;

(function () {
  document.documentElement.classList.add('metric-tip-js');

  let popover = null;
  let anchor = null;
  let hideTimer = null;

  function removePopover() {
    if (popover) {
      popover.remove();
      popover = null;
    }
    anchor = null;
  }

  function positionPopover(el, rect) {
    const margin = 8;
    el.style.left = '0';
    el.style.top = '0';
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    let left = rect.left;
    let top = rect.bottom + 6;
    if (left + w > window.innerWidth - margin) {
      left = window.innerWidth - w - margin;
    }
    if (left < margin) left = margin;
    if (top + h > window.innerHeight - margin) {
      top = rect.top - h - 6;
    }
    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }

  function showForTrigger(trigger) {
    clearTimeout(hideTimer);
    const wrap = trigger.closest('.metric-tip');
    if (!wrap) return;
    const body = wrap.querySelector('.metric-tip-body');
    if (!body) return;

    removePopover();
    anchor = trigger;
    popover = document.createElement('div');
    popover.className = 'metric-tip-popover';
    popover.setAttribute('role', 'tooltip');
    popover.textContent = body.textContent.trim();
    document.body.appendChild(popover);
    positionPopover(popover, trigger.getBoundingClientRect());
    trigger.setAttribute('aria-expanded', 'true');
  }

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      document.querySelectorAll('.metric-tip-trigger[aria-expanded="true"]').forEach(function (t) {
        t.setAttribute('aria-expanded', 'false');
      });
      removePopover();
    }, 120);
  }

  document.addEventListener('mouseover', function (e) {
    const tip = e.target.closest('.metric-tip');
    if (!tip) return;
    const trigger = tip.querySelector('.metric-tip-trigger');
    if (trigger) showForTrigger(trigger);
  });

  document.addEventListener('mouseout', function (e) {
    const tip = e.target.closest('.metric-tip');
    if (!tip) return;
    const related = e.relatedTarget;
    if (related && tip.contains(related)) return;
    if (anchor && tip.contains(anchor)) scheduleHide();
  });

  document.addEventListener('focusin', function (e) {
    const trigger = e.target.closest('.metric-tip-trigger');
    if (trigger) showForTrigger(trigger);
  });

  document.addEventListener('focusout', function (e) {
    if (e.target.closest('.metric-tip-trigger')) scheduleHide();
  });

  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('.metric-tip-trigger');
    if (trigger) {
      e.preventDefault();
      e.stopPropagation();
      if (anchor === trigger && popover) {
        scheduleHide();
      } else {
        showForTrigger(trigger);
      }
      return;
    }
    if (!e.target.closest('.metric-tip')) scheduleHide();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') scheduleHide();
  });

  window.addEventListener(
    'scroll',
    function () {
      if (popover && anchor) positionPopover(popover, anchor.getBoundingClientRect());
    },
    true
  );

  window.addEventListener('resize', function () {
    if (popover && anchor) positionPopover(popover, anchor.getBoundingClientRect());
  });
})();
