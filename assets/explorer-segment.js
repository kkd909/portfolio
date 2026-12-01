(function (global) {
  var STYLE_ID = 'explorer-segment-styles-v10';
  ['explorer-segment-styles', 'explorer-segment-styles-v2', 'explorer-segment-styles-v3', 'explorer-segment-styles-v4', 'explorer-segment-styles-v5', 'explorer-segment-styles-v6', 'explorer-segment-styles-v7', 'explorer-segment-styles-v8', 'explorer-segment-styles-v9'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.remove();
  });
  if (!document.getElementById(STYLE_ID)) {
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.view-bar{display:flex;align-items:center;justify-content:flex-start;flex-wrap:nowrap;gap:.45rem;padding:.25rem 1.5rem .6rem;flex-shrink:0}',
      '.view-bar .segment-slider{flex:0 0 auto}',
      '.content>.view-bar{background:#f0f4f8}',
      '.canvas>.view-bar{background:#f4f4f6}',
      '.table-panel>.view-bar{background:#fff;border-bottom:1px solid #e2e4e9}',
      '.view-label{font-family:"IBM Plex Mono",monospace;font-size:.58rem;letter-spacing:.08em;text-transform:uppercase;color:#6b7280;flex:0 0 auto;white-space:nowrap}',
      '.view-bar-extras{display:flex;align-items:center;gap:.5rem;margin-left:auto;flex:0 0 auto}',
      '.segment-slider{--segment-count:2;--segment-index:0;position:relative;display:grid;grid-template-columns:repeat(var(--segment-count),max-content);align-items:stretch;background:#fff;border:1px solid #e2e4e9;border-radius:999px;padding:2px;width:max-content;max-width:calc(100% - 5rem)}',
      '.segment-slider-thumb{position:absolute;top:2px;bottom:2px;left:2px;width:auto;background:var(--accent,#34d399);border-radius:999px;transition:transform .22s ease,width .22s ease;z-index:0;pointer-events:none;transform:translateX(0)}',
      '.segment-slider-btn{position:relative;z-index:1;border:none;background:transparent;font-family:"IBM Plex Mono",monospace;font-size:.54rem;letter-spacing:.01em;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding-top:.42rem;padding-bottom:.42rem;padding-left:24px;padding-right:24px;cursor:pointer;color:#6b7280;border-radius:999px;transition:color .2s;white-space:nowrap;text-align:center;min-width:0;-webkit-appearance:none;appearance:none}',
      '.segment-slider.segment-compact .segment-slider-btn{font-size:.48rem}',
      '.segment-slider-btn:hover{color:#0f1117}',
      '.segment-slider-btn.active{color:var(--accent-dark,#022c22);font-weight:500}',
      '@media (max-width:520px){.view-bar{flex-wrap:wrap}.view-bar .segment-slider{width:100%;max-width:100%}}'
    ].join('');
    document.head.appendChild(style);
  }

  function syncSegmentSliderThumb(el, index) {
    var thumb = el.querySelector('.segment-slider-thumb');
    var btn = el.querySelectorAll('.segment-slider-btn')[index];
    if (!thumb || !btn) return;
    thumb.style.width = btn.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
  }

  function measureSegmentSliderThumb(el, index) {
    requestAnimationFrame(function () {
      syncSegmentSliderThumb(el, index);
    });
  }

  function setExplorerSegment(sliderId, index) {
    var el = typeof sliderId === 'string' ? document.getElementById(sliderId) : sliderId;
    if (!el) return;
    el.style.setProperty('--segment-index', String(index));
    el.querySelectorAll('.segment-slider-btn').forEach(function (btn, i) {
      var on = i === index;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    measureSegmentSliderThumb(el, index);
  }

  function initSegmentSliders() {
    document.querySelectorAll('.segment-slider').forEach(function (el) {
      var buttons = el.querySelectorAll('.segment-slider-btn');
      var active = el.querySelector('.segment-slider-btn.active');
      var index = active ? Array.prototype.indexOf.call(buttons, active) : 0;
      if (index < 0) index = 0;
      measureSegmentSliderThumb(el, index);
    });
  }

  var resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initSegmentSliders, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSegmentSliders);
  } else {
    initSegmentSliders();
  }
  global.addEventListener('resize', onResize);
  if (global.document.fonts && global.document.fonts.ready) {
    global.document.fonts.ready.then(initSegmentSliders);
  }

  global.setExplorerSegment = setExplorerSegment;
  global.syncSegmentSliderThumb = syncSegmentSliderThumb;
  global.syncRoleSliderThumb = syncSegmentSliderThumb;
})(window);
